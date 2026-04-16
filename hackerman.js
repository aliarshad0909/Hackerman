const output = document.getElementById('output');

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function typeLine(text, speed = 40) {
  const line = document.createElement('div');
  line.className = 'line';
  output.appendChild(line);

  for (const char of text) {
    line.textContent += char;
    await delay(speed);
  }

  output.scrollTop = output.scrollHeight;
}

function askInput(question) {
  return new Promise((resolve) => {
    const line = document.createElement('div');
    line.className = 'line';

    const label = document.createElement('span');
    label.textContent = question + ' ';

    const input = document.createElement('input');
    input.type = 'text';
    input.style.background = 'transparent';
    input.style.color = '#00ff66';
    input.style.border = 'none';
    input.style.outline = 'none';
    input.style.fontFamily = 'Courier New, monospace';
    input.style.fontSize = '1rem';
    input.style.width = '60%';

    line.appendChild(label);
    line.appendChild(input);
    output.appendChild(line);

    input.focus();

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        const value = input.value.trim();
        input.disabled = true;
        resolve(value || 'Unknown');
      }
    });
  });
}

async function startHack() {
  await typeLine('Initializing Hack Program...', 80); // slow
  await delay(500);

  const userName = await askInput('Enter your name:');
  const targetData = await askInput('Which data do you want to hack?');

  await delay(400);
  await typeLine(`Welcome, ${userName}.`, 50); // medium
  await delay(500);

  await typeLine(`Preparing access to ${targetData}...`, 70); // slow-medium
  await delay(700);

  await typeLine('Connecting to secure server...', 45); // medium
  await delay(700);

  await typeLine('Bypassing firewall...', 35); // faster
  await delay(600);

  await typeLine('Decrypting credentials...', 30); // fast
  await delay(700);

  await typeLine(`Extracting ${targetData} records...`, 25); // fastest
  await delay(700);

  await typeLine('Access Granted.', 20); // very fast
}

startHack();
