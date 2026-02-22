document.addEventListener('DOMContentLoaded', () => {
    const actionBtn = document.getElementById('action-btn');
    const statusText = document.getElementById('release-status');

    actionBtn.addEventListener('click', () => {
        // Simple micro-interaction for testing
        actionBtn.innerText = 'Processing...';
        actionBtn.disabled = true;

        setTimeout(() => {
            actionBtn.innerText = 'Action Triggered!';
            statusText.style.background = 'rgba(129, 140, 248, 0.1)';
            statusText.style.color = '#818cf8';
            statusText.innerHTML = '<span class="pulse" style="background-color: #818cf8;"></span> Interaction Successful';
            
            console.log('Project Release Tester: Interaction complete.');
            
            setTimeout(() => {
                actionBtn.innerText = 'Trigger Action';
                actionBtn.disabled = false;
            }, 2000);
        }, 1000);
    });
});
