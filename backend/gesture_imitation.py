import cv2
import mediapipe as mp
import random
import time


gesture_metrics = {

    "gesture_accuracy": 0,

    "gesture_response_time": 0
}


def generate_gesture_frames():

    mp_pose = mp.solutions.pose

    pose = mp_pose.Pose()

    cap = cv2.VideoCapture(0)

    gestures = [

        "RAISE_ONE_HAND",

        "RAISE_BOTH_HANDS",

        "TOUCH_HEAD"
    ]

    total_trials = 6

    correct = 0

    response_times = []

    trial = 0

    target_gesture = random.choice(
        gestures
    )

    start_time = time.time()

    while True:

        ret, frame = cap.read()

        if not ret:
            break

        frame = cv2.flip(frame, 1)

        rgb = cv2.cvtColor(
            frame,
            cv2.COLOR_BGR2RGB
        )

        results = pose.process(rgb)

        detected_correct = False

        if results.pose_landmarks:

            lm = results.pose_landmarks.landmark

            left_wrist = lm[
                mp_pose.PoseLandmark.LEFT_WRIST
            ]

            right_wrist = lm[
                mp_pose.PoseLandmark.RIGHT_WRIST
            ]

            left_shoulder = lm[
                mp_pose.PoseLandmark.LEFT_SHOULDER
            ]

            right_shoulder = lm[
                mp_pose.PoseLandmark.RIGHT_SHOULDER
            ]

            nose = lm[
                mp_pose.PoseLandmark.NOSE
            ]

            if (
                target_gesture
                ==
                "RAISE_ONE_HAND"
            ):

                if (

                    left_wrist.y
                    <
                    left_shoulder.y

                    or

                    right_wrist.y
                    <
                    right_shoulder.y
                ):

                    detected_correct = True

            elif (
                target_gesture
                ==
                "RAISE_BOTH_HANDS"
            ):

                if (

                    left_wrist.y
                    <
                    left_shoulder.y

                    and

                    right_wrist.y
                    <
                    right_shoulder.y
                ):

                    detected_correct = True

            elif (
                target_gesture
                ==
                "TOUCH_HEAD"
            ):

                if (

                    abs(
                        left_wrist.x
                        -
                        nose.x
                    )
                    <
                    0.1

                    and

                    abs(
                        left_wrist.y
                        -
                        nose.y
                    )
                    <
                    0.15

                ) or (

                    abs(
                        right_wrist.x
                        -
                        nose.x
                    )
                    <
                    0.1

                    and

                    abs(
                        right_wrist.y
                        -
                        nose.y
                    )
                    <
                    0.15
                ):

                    detected_correct = True

        prompt_map = {

            "RAISE_ONE_HAND":
            "Raise One Hand",

            "RAISE_BOTH_HANDS":
            "Raise Both Hands",

            "TOUCH_HEAD":
            "Touch Your Head"
        }

        cv2.putText(
            frame,
            f"Do: {prompt_map[target_gesture]}",
            (30, 50),
            cv2.FONT_HERSHEY_SIMPLEX,
            1,
            (0, 0, 255),
            2
        )

        cv2.putText(
            frame,
            f"Trial {trial+1}/{total_trials}",
            (30, 100),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.8,
            (0, 255, 0),
            2
        )

        if detected_correct:

            correct += 1

            response_times.append(
                time.time() - start_time
            )

            trial += 1

            if trial >= total_trials:
                break

            target_gesture = random.choice(
                gestures
            )

            start_time = time.time()

            time.sleep(1)

        if (
            time.time()
            -
            start_time
        ) > 5:

            trial += 1

            if trial >= total_trials:
                break

            target_gesture = random.choice(
                gestures
            )

            start_time = time.time()

        ret2, buffer = cv2.imencode(
            '.jpg',
            frame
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

    accuracy = (
        correct / total_trials
    ) * 100

    avg_time = (

        sum(response_times)
        /
        len(response_times)

    ) if response_times else 0

    gesture_metrics[
        "gesture_accuracy"
    ] = round(
        accuracy,
        2
    )

    gesture_metrics[
        "gesture_response_time"
    ] = round(
        avg_time,
        2
    )