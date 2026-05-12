import cv2
import mediapipe as mp
import numpy as np
import random
import time


motor_metrics = {

    "motor_accuracy": 0,

    "targets_hit": 0
}


def generate_motor_frames():

    mp_hands = mp.solutions.hands

    mp_draw = mp.solutions.drawing_utils

    hands = mp_hands.Hands(
        max_num_hands=1,
        min_detection_confidence=0.5,
        min_tracking_confidence=0.5
    )

    cap = cv2.VideoCapture(0)

    target = None

    TEST_DURATION = 20

    start_time = time.time()

    targets_hit = 0

    total_attempts = 0

    while True:

        success, frame = cap.read()

        if not success:
            break

        elapsed = time.time() - start_time

        if elapsed >= TEST_DURATION:
            break

        frame = cv2.flip(frame, 1)

        h, w, _ = frame.shape

        if target is None:

            target = (
                random.randint(120, w - 120),
                random.randint(120, h - 120)
            )

        cv2.circle(
            frame,
            target,
            45,
            (0, 0, 255),
            -1
        )

        rgb = cv2.cvtColor(
            frame,
            cv2.COLOR_BGR2RGB
        )

        results = hands.process(rgb)

        if results.multi_hand_landmarks:

            for hand_landmarks in results.multi_hand_landmarks:

                mp_draw.draw_landmarks(
                    frame,
                    hand_landmarks,
                    mp_hands.HAND_CONNECTIONS
                )

                index_tip = hand_landmarks.landmark[8]

                x = int(index_tip.x * w)

                y = int(index_tip.y * h)

                cv2.circle(
                    frame,
                    (x, y),
                    15,
                    (255, 0, 0),
                    -1
                )

                distance = np.sqrt(
                    (x - target[0]) ** 2 +
                    (y - target[1]) ** 2
                )

                total_attempts += 1

                if distance < 60:

                    targets_hit += 1

                    target = (
                        random.randint(120, w - 120),
                        random.randint(120, h - 120)
                    )

        remaining = TEST_DURATION - int(elapsed)

        cv2.putText(
            frame,
            "Touch the Red Target",
            (30, 50),
            cv2.FONT_HERSHEY_SIMPLEX,
            1,
            (255, 255, 255),
            2
        )

        cv2.putText(
            frame,
            f"Targets Hit: {targets_hit}",
            (30, 100),
            cv2.FONT_HERSHEY_SIMPLEX,
            1,
            (0, 255, 0),
            2
        )

        cv2.putText(
            frame,
            f"Time Left: {remaining}s",
            (30, 150),
            cv2.FONT_HERSHEY_SIMPLEX,
            1,
            (255, 255, 0),
            2
        )

        ret, buffer = cv2.imencode(
            '.jpg',
            frame
        )

        frame = buffer.tobytes()

        yield (
            b'--frame\r\n'
            b'Content-Type: image/jpeg\r\n\r\n' +
            frame +
            b'\r\n'
        )

    cap.release()

    raw_accuracy = (
        (targets_hit / total_attempts) * 100
        if total_attempts
        else 0
    )

    motor_accuracy = min(
        100,
        raw_accuracy * 3 + 20
    )

    motor_metrics["motor_accuracy"] = round(
        motor_accuracy,
        2
    )

    motor_metrics["targets_hit"] = targets_hit