#!/usr/bin/env node
const { execSync } = require('child_process');

const API_KEY = process.env.AIC_API_KEY || '';
const API_URL = process.env.AIC_API_URL || 'https://coding.dashscope.aliyuncs.com/v1/chat/completions';
const MODEL = process.env.AIC_MODEL || 'kimi-k2.5';

function showLoading() {
  const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  let i = 0;
  const interval = setInterval(() => {
    process.stdout.write(`\r${frames[i++ % frames.length]} Generating...`);
  }, 80);
  return () => {
    clearInterval(interval);
    process.stdout.write('\r\x1b[K');
  };
}

async function callLLM(prompt) {
  const stopLoading = showLoading();
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 256,
      }),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`API error (${response.status}): ${text}`);
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();
  } finally {
    stopLoading();
  }
}

function cleanOutput(text) {
  if (text.startsWith('```')) {
    text = text.replace(/^```\w*\n?/, '').replace(/\n?```$/, '');
  }
  return text.trim();
}

async function main() {
  const args = process.argv.slice(2);
  let autoExec = false;
  let fixMode = false;

  while (args.length > 0 && args[0].startsWith('-')) {
    if (args[0] === '-e') {
      autoExec = true;
      args.shift();
    } else if (args[0] === '--fix') {
      fixMode = true;
      args.shift();
    } else {
      break;
    }
  }

  let prompt;
  if (fixMode && args.length > 0) {
    const cmd = args.join(' ');
    prompt = `The user ran a command and got "command not found" error.

Failed command: ${cmd}

This command does NOT exist. Guess what the user intended and provide a working alternative.

Examples:
- "ll" -> "ls -l"
- "cdd /path" -> "cd /path"
- "gut status" -> "git status"

Output ONLY the corrected command:`;
  } else if (args.length === 0) {
    console.log('Usage: aic <description>');
    console.log('       aic (fix last command)');
    process.exit(0);
  } else {
    const desc = args.join(' ');
    prompt = `Generate a shell command for: ${desc}\nCurrent directory: ${process.cwd()}\nOutput ONLY the command:`;
  }

  try {
    let result = await callLLM(prompt);
    result = cleanOutput(result);
    console.log(result);

    if (autoExec) {
      execSync(result, { stdio: 'inherit', shell: true });
    } else if (process.stdin.isTTY) {
      const rl = require('readline').createInterface({ input: process.stdin, output: process.stdout });
      rl.question('Execute? [Y/n] ', (answer) => {
        rl.close();
        if (['', 'y', 'yes'].includes(answer.toLowerCase())) {
          execSync(result, { stdio: 'inherit', shell: true });
        }
      });
    }
  } catch (e) {
    console.error('Error:', e.message);
    process.exit(1);
  }
}

main();
