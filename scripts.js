document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = usernameInput.value;
    const password = passwordInput.value;

    if (username === 'ADMINCODE12' && password === '2521218RTSAW') {
      alert('Access granted. Downloading audio...');

      // Create an invisible <a> element to download the audio file
      const link = document.createElement('a');
      link.href = 'Zips_last_message.mp3';  // Make sure this matches your actual audio file name
      link.download = 'Zips_last_message.mp3';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clear inputs (optional)
      usernameInput.value = '';
      passwordInput.value = '';
    } else {
      alert('Incorrect username or password.');
    }
  });
});
