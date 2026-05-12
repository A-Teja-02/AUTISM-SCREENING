import cv2
import mediapipe as mp
import numpy as np
import random
import time
from collections import deque


joint_attention_metrics = {

    "joint_attention_accuracy": 0,

    "average_response_latency": 0
}


def generate_joint_attention_frames():

    LEFT_IRIS = [474, 475, 476, 477]
    RIGHT_IRIS = [469, 470, 471, 472]

    LEFT_EYE_LEFT_CORNER = 33
    LEFT_EYE_RIGHT_CORNER = 133

    RIGHT_EYE_LEFT_CORNER = 362
    RIGHT_EYE_RIGHT_CORNER = 263

    mp_face_mesh = mp.solutions.face_mesh

    face_mesh = mp_face_mesh.FaceMesh(
        refine_landmarks=True
    )

    cap = cv2.VideoCapture(0)

    baseline_samples = []

    ratio_history = deque(maxlen=5)

    calibration_done = False

    calibration_start = time.time()

    baseline_ratio = None

    total_trials = 10

    trial_scores = []

    response_latencies = []

    FIXATION_THRESHOLD = 5

    current_target = random.choice(
        ["LEFT", "RIGHT"]
    )

    trial_start = time.time()

    correct_frames = 0

    total_frames = 0

    first_correct_time = None

    consecutive_correct_frames = 0

    trial_count = 1

    while True:

        ret, frame = cap.read()

        if not ret:
            break

        frame = cv2.flip(frame, 1)

        rgb_frame = cv2.cvtColor(
            frame,
            cv2.COLOR_BGR2RGB
        )

        results = face_mesh.process(
            rgb_frame
        )

        stimulus = 255 * np.ones(
            (720, 1400, 3),
            dtype=np.uint8
        )

        gaze = "UNKNOWN"

        if results.multi_face_landmarks:

            for face_landmarks in results.multi_face_landmarks:

                h, w, _ = frame.shape

                def avg_x(indices):

                    pts = []

                    for idx in indices:

                        lm = face_landmarks.landmark[idx]

                        pts.append(
                            int(lm.x * w)
                        )

                    return (
                        sum(pts)
                        /
                        len(pts)
                    )

                left_iris_x = avg_x(
                    LEFT_IRIS
                )

                right_iris_x = avg_x(
                    RIGHT_IRIS
                )

                left_eye_left = int(
                    face_landmarks.landmark[
                        LEFT_EYE_LEFT_CORNER
                    ].x * w
                )

                left_eye_right = int(
                    face_landmarks.landmark[
                        LEFT_EYE_RIGHT_CORNER
                    ].x * w
                )

                right_eye_left = int(
                    face_landmarks.landmark[
                        RIGHT_EYE_LEFT_CORNER
                    ].x * w
                )

                right_eye_right = int(
                    face_landmarks.landmark[
                        RIGHT_EYE_RIGHT_CORNER
                    ].x * w
                )

                left_ratio = (
                    (left_iris_x - left_eye_left)
                    /
                    (left_eye_right - left_eye_left)
                )

                right_ratio = (
                    (right_iris_x - right_eye_left)
                    /
                    (right_eye_right - right_eye_left)
                )

                avg_ratio = (
                    left_ratio + right_ratio
                ) / 2

                if not calibration_done:

                    baseline_samples.append(
                        avg_ratio
                    )

                    cv2.putText(
                        stimulus,
                        "LOOK CENTER - CALIBRATING",
                        (350, 360),
                        cv2.FONT_HERSHEY_SIMPLEX,
                        1.2,
                        (0, 0, 255),
                        3
                    )

                    if (
                        time.time()
                        -
                        calibration_start
                    ) > 3:

                        baseline_ratio = (
                            sum(baseline_samples)
                            /
                            len(baseline_samples)
                        )

                        calibration_done = True

                else:

                    ratio_history.append(
                        avg_ratio
                    )

                    smooth_ratio = (
                        sum(ratio_history)
                        /
                        len(ratio_history)
                    )

                    margin = 0.05

                    if (
                        smooth_ratio
                        <
                        baseline_ratio - margin
                    ):

                        gaze = "RIGHT"

                    elif (
                        smooth_ratio
                        >
                        baseline_ratio + margin
                    ):

                        gaze = "LEFT"

                    else:

                        gaze = "CENTER"

        if calibration_done:

            left_color = (
                (0, 255, 0)
                if current_target == "LEFT"
                else (180, 180, 180)
            )

            right_color = (
                (0, 255, 0)
                if current_target == "RIGHT"
                else (180, 180, 180)
            )

            cv2.circle(
                stimulus,
                (300, 360),
                60,
                left_color,
                -1
            )

            cv2.circle(
                stimulus,
                (1100, 360),
                60,
                right_color,
                -1
            )

            cv2.putText(
                stimulus,
                f"Trial {trial_count}/{total_trials}",
                (550, 90),
                cv2.FONT_HERSHEY_SIMPLEX,
                1.2,
                (0, 0, 0),
                3
            )

            cv2.putText(
                stimulus,
                f"Gaze: {gaze}",
                (50, 90),
                cv2.FONT_HERSHEY_SIMPLEX,
                1.2,
                (255, 0, 0),
                3
            )

            total_frames += 1

            if gaze == current_target:

                correct_frames += 1

                consecutive_correct_frames += 1

                if (
                    first_correct_time is None
                    and
                    consecutive_correct_frames
                    >= FIXATION_THRESHOLD
                ):

                    first_correct_time = (
                        time.time()
                        -
                        trial_start
                    )

            else:

                consecutive_correct_frames = 0

            if (
                time.time()
                -
                trial_start
            ) > 2:

                trial_accuracy = (
                    (correct_frames / total_frames)
                    * 100
                ) if total_frames else 0

                trial_scores.append(
                    trial_accuracy
                )

                if (
                    first_correct_time
                    is not None
                ):

                    response_latencies.append(
                        first_correct_time
                    )

                trial_count += 1

                if (
                    trial_count > total_trials
                ):
                    break

                current_target = random.choice(
                    ["LEFT", "RIGHT"]
                )

                trial_start = time.time()

                correct_frames = 0

                total_frames = 0

                first_correct_time = None

                consecutive_correct_frames = 0

        ret2, buffer = cv2.imencode(
            '.jpg',
            stimulus
        )

        frame_bytes = buffer.tobytes()

        yield (
            b'--frame\r\n'
            b'Content-Type: image/jpeg\r\n\r\n'
            +
            frame_bytes
            +
            b'\r\n'
        )

    cap.release()

    overall_accuracy = (
        sum(trial_scores)
        /
        len(trial_scores)
    ) if trial_scores else 0

    avg_latency = (
        sum(response_latencies)
        /
        len(response_latencies)
    ) if response_latencies else 0

    joint_attention_metrics[
        "joint_attention_accuracy"
    ] = round(
        overall_accuracy,
        2
    )

    joint_attention_metrics[
        "average_response_latency"
    ] = round(
        avg_latency,
        2
    )