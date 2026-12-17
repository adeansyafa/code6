
import * as Notifications from 'expo-notifications';

// ==========================================
// CODELAB 1: DAILY LOCAL NOTIFICATION
// ==========================================

export async function scheduleFiveSecondNotification() {
    await Notifications.scheduleNotificationAsync({
        content: {
            title: 'Lunchtime Operative! 🍲',
            body: 'Your favorite Level 5 Seblak spot is open. Order now before it sells out!',
            sound: true,
            data: {
                promoCode: 'EATGOOD99',
            },
        },
        trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            hour: 12,
            minute: 0,
        },
    });
}

// ==========================================
// CODELAB 2: SCHEDULE AND CANCEL NOTIFICATION
// ==========================================

let activeReminderId: string | null = null;

export async function startMissionWithReminder() {
    activeReminderId = await Notifications.scheduleNotificationAsync({
        content: {
            title: 'Tactical HQ Alert',
            body: 'Operative! Only 5 minutes remaining to secure your sector!',
            sound: true,
        },
        trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds: 1800,
            repeats: false,
        },
    });

    console.log('Reminder scheduled with ID:', activeReminderId);
}

export async function completeMissionAndCancelAlert() {
    if (!activeReminderId) {
        console.log('No active reminder to cancel.');
        return;
    }

    await Notifications.cancelScheduledNotificationAsync(activeReminderId);

    activeReminderId = null;

    console.log('Mission accomplished! Scheduled alarm successfully canceled.');
}
