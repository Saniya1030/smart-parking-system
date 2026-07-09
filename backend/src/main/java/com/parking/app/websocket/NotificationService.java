package com.parking.app.websocket;

import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.Map;

/**
 * Central place to push real-time messages to all connected clients.
 * Frontend subscribes to /topic/slots and /topic/notifications.
 */
@Service
@RequiredArgsConstructor
public class NotificationService {

    private final SimpMessagingTemplate messagingTemplate;

    public void broadcastSlotUpdate(Object slotPayload) {
        messagingTemplate.convertAndSend("/topic/slots", slotPayload);
    }

    public void broadcastNotification(String type, String message) {
        messagingTemplate.convertAndSend("/topic/notifications", Map.of(
                "type", type,
                "message", message
        ));
    }
}
