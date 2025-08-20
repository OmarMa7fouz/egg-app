// Enhanced Egg Timer with Animations
class EggTimer {
    constructor() {
        this.timeLeft = 0;
        this.totalTime = 0;
        this.isRunning = false;
        this.interval = null;
        this.audioContext = null;
        
        this.initializeElements();
        this.setupEventListeners();
        this.setupAudio();
        this.updateDisplay();
    }
    
    initializeElements() {
        this.minutesInput = document.getElementById('minutes');
        this.secondsInput = document.getElementById('seconds');
        this.timerDisplay = document.getElementById('timerDisplay');
        this.timerLabel = document.getElementById('timerLabel');
        this.timerCircle = document.getElementById('timerCircle');
        this.progressCircle = document.getElementById('progressCircle');
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.modal = document.getElementById('timerModal');
        
        // Set up progress ring
        const radius = this.progressCircle.r.baseVal.value;
        this.circumference = radius * 2 * Math.PI;
        this.progressCircle.style.strokeDasharray = `${this.circumference} ${this.circumference}`;
        this.progressCircle.style.strokeDashoffset = this.circumference;
    }
    
    setupEventListeners() {
        this.startBtn.addEventListener('click', () => this.startTimer());
        this.pauseBtn.addEventListener('click', () => this.pauseTimer());
        this.resetBtn.addEventListener('click', () => this.resetTimer());
        
        // Input validation
        this.minutesInput.addEventListener('input', () => this.validateInput(this.minutesInput, 59));
        this.secondsInput.addEventListener('input', () => this.validateInput(this.secondsInput, 59));
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                if (this.isRunning) {
                    this.pauseTimer();
                } else {
                    this.startTimer();
                }
            } else if (e.code === 'Escape') {
                this.resetTimer();
            }
        });
    }
    
    setupAudio() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Audio not supported');
        }
    }
    
    validateInput(input, max) {
        let value = parseInt(input.value) || 0;
        if (value < 0) value = 0;
        if (value > max) value = max;
        input.value = value;
    }
    
    startTimer() {
        if (!this.isRunning) {
            if (this.timeLeft === 0) {
                const minutes = parseInt(this.minutesInput.value) || 0;
                const seconds = parseInt(this.secondsInput.value) || 0;
                this.timeLeft = minutes * 60 + seconds;
                this.totalTime = this.timeLeft;
                
                if (this.timeLeft === 0) {
                    this.showNotification('Please set a time first!', 'warning');
                return;
                }
            }
            
            this.isRunning = true;
            this.timerCircle.classList.add('countdown-active');
            this.startBtn.style.display = 'none';
            this.pauseBtn.style.display = 'inline-block';
            this.timerLabel.textContent = 'Cooking...';
            
            this.interval = setInterval(() => {
                this.timeLeft--;
                this.updateDisplay();
                this.updateProgress();
                
                if (this.timeLeft <= 0) {
                    this.completeTimer();
                }
            }, 1000);
        }
    }
    
    pauseTimer() {
        if (this.isRunning) {
            this.isRunning = false;
            this.timerCircle.classList.remove('countdown-active');
            this.startBtn.style.display = 'inline-block';
            this.pauseBtn.style.display = 'none';
            this.timerLabel.textContent = 'Paused';
            
            clearInterval(this.interval);
        }
    }
    
    resetTimer() {
        this.pauseTimer();
        this.timeLeft = 0;
        this.totalTime = 0;
        this.timerCircle.classList.remove('countdown-active');
        this.startBtn.style.display = 'inline-block';
        this.pauseBtn.style.display = 'none';
        this.timerLabel.textContent = 'Ready to Start';
        this.progressCircle.style.strokeDashoffset = this.circumference;
        this.updateDisplay();
        this.closeModal();
    }
    
    updateDisplay() {
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        this.timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    updateProgress() {
        if (this.totalTime > 0) {
            const progress = this.timeLeft / this.totalTime;
            const offset = this.circumference - (progress * this.circumference);
            this.progressCircle.style.strokeDashoffset = offset;
        }
    }
    
    completeTimer() {
        this.pauseTimer();
        this.timerLabel.textContent = 'Done!';
        this.playCompletionSound();
        this.showModal();
        this.showNotification('🥚 Your eggs are ready! 🥚', 'success');
    }
    
    playCompletionSound() {
        if (this.audioContext) {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
            oscillator.frequency.setValueAtTime(600, this.audioContext.currentTime + 0.1);
            oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime + 0.2);
            
            gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.3);
        }
    }
    
    showModal() {
        this.modal.style.display = 'flex';
        this.modal.style.animation = 'fadeIn 0.3s ease-in-out';
    }
    
    closeModal() {
        this.modal.style.display = 'none';
    }
    
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 2rem;
            border-radius: 10px;
            color: white;
            font-weight: 600;
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        `;
        
        // Set background color based on type
        switch(type) {
            case 'success':
                notification.style.background = 'linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)';
                break;
            case 'warning':
                notification.style.background = 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)';
                break;
            case 'error':
                notification.style.background = 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)';
                break;
            default:
                notification.style.background = 'linear-gradient(135deg, #ff8c42 0%, #ff6b35 100%)';
        }
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Global functions for modal
function closeModal() {
    timer.closeModal();
}

function resetTimer() {
    timer.resetTimer();
}

// Initialize timer when DOM is loaded
let timer;
document.addEventListener('DOMContentLoaded', function() {
    timer = new EggTimer();
    
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.9); }
            to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
        }
        
        .modal-content {
            background: white;
            border-radius: 20px;
            padding: 2rem;
            max-width: 500px;
            width: 90%;
            text-align: center;
            box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        }
        
        .modal-header h2 {
            color: #ff8c42;
            margin-bottom: 1rem;
            font-size: 2rem;
        }
        
        .modal-body {
            margin: 1.5rem 0;
        }
        
        .modal-body p {
            color: #5d4037;
            font-size: 1.1rem;
            margin-bottom: 1.5rem;
        }
        
        .egg-tips {
            background: rgba(255, 140, 66, 0.1);
            padding: 1.5rem;
            border-radius: 15px;
            border-left: 4px solid #ff8c42;
        }
        
        .egg-tips h3 {
            color: #ff8c42;
            margin-bottom: 1rem;
        }
        
        .egg-tips ul {
            text-align: left;
            color: #5d4037;
        }
        
        .egg-tips li {
            margin-bottom: 0.5rem;
            padding-left: 1rem;
        }
        
        .modal-footer {
            display: flex;
            gap: 1rem;
            justify-content: center;
            flex-wrap: wrap;
        }
        
        .modal-footer .timer-btn {
            min-width: 120px;
        }
    `;
    document.head.appendChild(style);
});