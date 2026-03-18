/**
 * UMLO Application Logic
 * Powered by Alpine.js
 */

document.addEventListener('alpine:init', () => {
    Alpine.data('umloApp', () => ({
        isRunning: false,
        sidebarOpen: false,
        currentToken: '',
        status: 'idle', // idle, running
        stats: {
            activeTime: '00:00:00',
            contribution: 0,
            demand: 'Normal',
            ranking: '#---'
        },

        init() {
            console.log('UMLO App Initialized');
            // Mock dynamic stats if running
            setInterval(() => {
                if (this.isRunning) {
                    this.stats.contribution += Math.floor(Math.random() * 2);
                }
            }, 5000);
        },

        toggleStart() {
            this.isRunning = !this.isRunning;
            this.status = this.isRunning ? 'running' : 'idle';

            if (this.isRunning) {
                this.showNotification('Contribuição iniciada');
            } else {
                this.showNotification('Contribuição pausada');
            }
        },

        toggleSidebar() {
            this.sidebarOpen = !this.sidebarOpen;
        },

        login() {
            if (this.currentToken.trim() !== '') {
                window.location.href = 'index.html';
            } else {
                alert('Por favor, insira um token válido.');
            }
        },

        logout() {
            window.location.href = 'login.html';
        },

        showNotification(message) {
            // Simplified notification logic for now
            console.log('Notification:', message);
            // In a real app we could use a custom toast
        }
    }));
});
