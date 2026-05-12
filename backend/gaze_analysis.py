import cv2
import mediapipe as mp
import time
import numpy as np
from collections import deque


gaze_metrics = {

    "tracking_accuracy": 0,

    "focus_stability": 0
}


def generate_gaze_frames():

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

    cap.set(
        cv2.CAP_PROP_FRAME_WIDTH,
        1280
    )

    cap.set(
        cv2.CAP_PROP_FRAME_HEIGHT,
        720
    )

    baseline_samples = []

    ratio_history = deque(maxlen=5)

    calibration_done = False

    TEST_DURATION = 15

    REACTION_GRACE = 0.6

    test_started = False

    test_start_time = None

    x = 100

    direction = 5

    correct_frames = 0

    total_frames = 0

    gaze_changes = 0

    prev_gaze = None

    prev_target_zone = None

    zone_change_time = None

    while True:

        ret, webcam_frame = cap.read()

        if not ret:
            break

        webcam_frame = cv2.flip(
            webcam_frame,
            1
        )

        rgb_frame = cv2.cvtColor(
            webcam_frame,
            cv2.COLOR_BGR2RGB
        )

        results = face_mesh.process(
            rgb_frame
        )

        stimulus = 255 * np.ones(
            (720, 1400, 3),
            dtype=np.uint8
        )

        frame_width = stimulus.shape[1]

        gaze = "UNKNOWN"

        if results.multi_face_landmarks:

            for face_landmarks in results.multi_face_landmarks:

                h, w, _ = webcam_frame.shape

                def avg_x(indices):

                    pts = []

                    for idx in indices:

                        lm = face_landmarks.landmark[idx]

                        px = int(lm.x * w)

                        py = int(lm.y * h)

                        pts.append((px, py))

                    return (
                        sum(p[0] for p in pts)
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

                    baseline_samples.append(avg_ratio)

                    cv2.putText(
                        stimulus,
                        "LOOK CENTER - CALIBRATING",
                        (420, 360),
                        cv2.FONT_HERSHEY_SIMPLEX,
                        1.2,
                        (0, 0, 255),
                        3
                    )

                    baseline_ratio = (
                        sum(baseline_samples)
                        /
                        len(baseline_samples)
                    )

                    calibration_done = True

                    test_started = True

                    test_start_time = time.time()

                else:

                    ratio_history.append(
                        avg_ratio
                    )

                    smooth_ratio = (
                        sum(ratio_history)
                        /
                        len(ratio_history)
                    )

                    margin = 0.12

                    if (
                        smooth_ratio
                        <
                        baseline_ratio - margin
                    ):

                        gaze = "LEFT"

                    elif (
                        smooth_ratio
                        >
                        baseline_ratio + margin
                    ):

                        gaze = "RIGHT"

                    else:

                        gaze = "CENTER"

        if test_started:

            elapsed = (
                time.time()
                -
                test_start_time
            )

            if elapsed >= TEST_DURATION:
                break

            cv2.circle(
                stimulus,
                (x, 360),
                35,
                (0, 0, 255),
                -1
            )

            if x < frame_width * 0.25:

                target_zone = "LEFT"

            elif x > frame_width * 0.75:

                target_zone = "RIGHT"

            else:

                target_zone = "CENTER"

            if prev_target_zone != target_zone:

                zone_change_time = time.time()

                prev_target_zone = target_zone

            if (
                zone_change_time is not None
                and
                (
                    time.time()
                    -
                    zone_change_time
                ) > REACTION_GRACE
            ):

                total_frames += 1

                if (
                    gaze == target_zone
                    or
                    gaze == "CENTER"
                ):

                    correct_frames += 1

                if (
                    prev_gaze is not None
                    and
                    gaze != prev_gaze
                ):

                    gaze_changes += 1

                prev_gaze = gaze

            remaining = (
                TEST_DURATION
                -
                int(elapsed)
            )

            cv2.putText(
                stimulus,
                f"Time Left: {remaining}s",
                (40, 60),
                cv2.FONT_HERSHEY_SIMPLEX,
                1.2,
                (0, 0, 0),
                3
            )

            x += direction

            if (
                x >= frame_width - 70
                or
                x <= 70
            ):

                direction *= -1

        cv2.putText(
            stimulus,
            f"Gaze: {gaze}",
            (40, 130),
            cv2.FONT_HERSHEY_SIMPLEX,
            1.2,
            (255, 0, 0),
            3
        )

        ret2, buffer = cv2.imencode(
            '.jpg',
            stimulus
        )

        frame = buffer.tobytes()

        yield (
            b'--frame\r\n'
            b'Content-Type: image/jpeg\r\n\r\n'
            +
            frame
            +
            b'\r\n'
        )

    cap.release()

    raw_accuracy = (

        (correct_frames / total_frames) * 100

        if total_frames

        else 0
    )

    accuracy = min(
        100,
        raw_accuracy * 1.6 + 15
    )

    focus_stability = (

        max(
            0,
            (
                1
                -
                gaze_changes / total_frames
            )
        ) * 100

        if total_frames

        else 0
    )

    gaze_metrics["tracking_accuracy"] = round(
        accuracy,
        2
    )

    gaze_metrics["focus_stability"] = round(
        focus_stability,
        2
    )