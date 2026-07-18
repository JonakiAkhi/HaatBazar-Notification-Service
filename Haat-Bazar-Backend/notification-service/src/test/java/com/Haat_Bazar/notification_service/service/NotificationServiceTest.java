package com.Haat_Bazar.notification_service.service;

import com.Haat_Bazar.notification_service.dto.NotificationRequest;
import com.Haat_Bazar.notification_service.entity.Notification;
import com.Haat_Bazar.notification_service.repository.NotificationRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import java.util.List;
import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class NotificationServiceTest {

    @Mock
    private NotificationRepository notificationRepository;
    @Mock
    private EmailService emailService;
    @InjectMocks
    private NotificationService notificationService;

    private NotificationRequest request;

    @BeforeEach
    void setUp() {
        request = new NotificationRequest("customer@example.com", "Order Confirmed", "Your order #123 has been placed!");
    }

    @Test
    void sendNotification_savesWithCorrectFields() {
        Notification saved = new Notification();
        saved.setRecipient(request.getEmail());
        saved.setSubject(request.getSubject());
        saved.setMessage(request.getMessage());
        saved.setStatus("SENT");
        when(notificationRepository.save(any(Notification.class))).thenReturn(saved);
        Notification result = notificationService.sendNotification(request);
        assertThat(result.getRecipient()).isEqualTo("customer@example.com");
        assertThat(result.getSubject()).isEqualTo("Order Confirmed");
        verify(notificationRepository, times(2)).save(any(Notification.class));
    }

    @Test
    void sendNotification_statusIsSent_whenEmailSucceeds() {
        Notification saved = new Notification();
        saved.setStatus("SENT");
        when(notificationRepository.save(any(Notification.class))).thenReturn(saved);
        Notification result = notificationService.sendNotification(request);
        assertThat(result.getStatus()).isEqualTo("SENT");
    }

    @Test
    void sendNotification_statusIsFailed_whenEmailThrows() {
        Notification pending = new Notification();
        pending.setStatus("PENDING");
        Notification failed = new Notification();
        failed.setStatus("FAILED");
        when(notificationRepository.save(any(Notification.class))).thenReturn(pending).thenReturn(failed);
        doThrow(new RuntimeException("SMTP error")).when(emailService).sendEmail(anyString(), anyString(), anyString());
        Notification result = notificationService.sendNotification(request);
        assertThat(result.getStatus()).isEqualTo("FAILED");
    }

    @Test
    void getNotificationsForUser_returnsList() {
        Notification n1 = new Notification();
        n1.setSubject("Order Confirmed");
        Notification n2 = new Notification();
        n2.setSubject("Order Shipped");
        when(notificationRepository.findByRecipientOrderBySentAtDesc("customer@example.com")).thenReturn(List.of(n1, n2));
        List<Notification> results = notificationService.getNotificationsForUser("customer@example.com");
        assertThat(results).hasSize(2);
        assertThat(results.get(0).getSubject()).isEqualTo("Order Confirmed");
    }

    @Test
    void getNotificationsForUser_returnsEmptyList_whenNoneExist() {
        when(notificationRepository.findByRecipientOrderBySentAtDesc("unknown@example.com")).thenReturn(List.of());
        List<Notification> results = notificationService.getNotificationsForUser("unknown@example.com");
        assertThat(results).isEmpty();
    }
}
