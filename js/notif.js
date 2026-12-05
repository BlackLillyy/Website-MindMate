document.addEventListener("DOMContentLoaded", function () {

    const notificationBtn = document.getElementById("notificationBtn");
    const notificationDropdown = document.getElementById("notificationDropdown");
    const notificationBadge = document.getElementById("notificationBadge");
    const notificationList = document.getElementById("notificationList");
    const markAllReadBtn = document.getElementById("markAllRead");

    if (!notificationBtn || !notificationDropdown) return;

    const STORAGE_KEY = "mindmateNotifications";

    function getNotifications() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (error) {
            console.error("Gagal membaca notifikasi:", error);
            return [];
        }
    }

    function saveNotifications(notifications) {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(notifications)
        );
    }

    function renderNotifications() {
        const notifications = getNotifications();

        if (!notificationList) return;

        const unreadCount = notifications.filter(
            notification => !notification.read
        ).length;

        notificationBadge.textContent = unreadCount;
        notificationBadge.hidden = unreadCount === 0;

        if (notifications.length === 0) {
            notificationList.innerHTML = `
                <p class="empty-notification">
                    Belum ada notifikasi.
                </p>
            `;
            return;
        }

        notificationList.innerHTML = notifications.map(notification => `
            <div class="notification-item ${notification.read ? "read" : "unread"}"
                 data-id="${notification.id}">

                <div class="notification-content">
                    <strong>${escapeHTML(notification.title)}</strong>

                    <p>${escapeHTML(notification.message)}</p>

                    <small>${formatDate(notification.date)}</small>
                </div>

                <button class="delete-notification"
                        data-id="${notification.id}"
                        aria-label="Hapus notifikasi">
                    ×
                </button>

            </div>
        `).join("");

    }

    function escapeHTML(text) {
        return String(text).replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    }

    function formatDate(date) {
        return new Date(date).toLocaleString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    window.addMindMateNotification = function (
        title,
        message,
        type = "general",
        uniqueId = null
    ) {
        const notifications = getNotifications();

        if (
            uniqueId &&
            notifications.some(item => item.uniqueId === uniqueId)
        ) {
            return;
        }

        const newNotification = {
            id: Date.now().toString() + Math.random().toString(36).slice(2),
            uniqueId: uniqueId,
            title: title,
            message: message,
            type: type,
            date: new Date().toISOString(),
            read: false
        };

        notifications.unshift(newNotification);

        saveNotifications(notifications);
        renderNotifications();
    };

    function checkDailyReminder() {

        const today = new Date();
        const dateKey = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");

        const lastReminder = localStorage.getItem("lastDailyReminder");

        if (lastReminder === dateKey) {
            return;
        }

        const dailyMessages = [
            "Jangan lupa cek kondisi mood kamu hari ini!",
            "Sudahkah kamu memberi waktu untuk diri sendiri?",
            "Yuk, luangkan waktu untuk refleksi hari ini.",
            "Jangan lupa pantau beban akademikmu, ya.",
            "Bagaimana perjalanan emosionalmu minggu ini?",
            "Ambil jeda sejenak dan perhatikan kondisi dirimu.",
            "Yuk, lihat kembali perjalanan kesehatan mentalmu."
        ];

        const day = today.getDay();

        window.addMindMateNotification(
            "Daily Reminder",
            dailyMessages[day],
            "reminder",
            `daily-${dateKey}`
        );

        localStorage.setItem("lastDailyReminder", dateKey);
    }

    notificationBtn.addEventListener("click", function (event) {
        event.stopPropagation();

        notificationDropdown.classList.toggle("show");
    });

    document.addEventListener("click", function (event) {
        if (
            !notificationDropdown.contains(event.target) &&
            !notificationBtn.contains(event.target)
        ) {
            notificationDropdown.classList.remove("show");
        }
    });

    if (markAllReadBtn) {
        markAllReadBtn.addEventListener("click", function () {
            const notifications = getNotifications().map(item => ({
                ...item,
                read: true
            }));

            saveNotifications(notifications);
            renderNotifications();
        });
    }

    notificationList.addEventListener("click", function (event) {

        const deleteBtn = event.target.closest(".delete-notification");

        if (deleteBtn) {
            const id = deleteBtn.dataset.id;

            const notifications = getNotifications().filter(
                item => item.id !== id
            );

            saveNotifications(notifications);
            renderNotifications();
            return;
        }

        const item = event.target.closest(".notification-item");

        if (item) {
            const id = item.dataset.id;

            const notifications = getNotifications().map(notification => {
                if (notification.id === id) {
                    return { ...notification, read: true };
                }

                return notification;
            });

            saveNotifications(notifications);
            renderNotifications();
        }

    });

    window.addEventListener("storage", function (event) {
        if (event.key === STORAGE_KEY) {
            renderNotifications();
        }
    });

    checkDailyReminder();
    renderNotifications();

});
