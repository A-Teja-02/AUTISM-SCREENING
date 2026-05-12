def compute_motor_composite(
    motor_accuracy,
    average_reach_time,
    gesture_accuracy,
    gesture_response_time
):
    reach_time_score = max(0, 100 - (average_reach_time * 20))
    gesture_time_score = max(0, 100 - (gesture_response_time * 20))

    composite = (
        0.40 * motor_accuracy +
        0.20 * reach_time_score +
        0.25 * gesture_accuracy +
        0.15 * gesture_time_score
    )

    return round(composite, 2)