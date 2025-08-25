import c from 'ansi-colors';
import { useEffect, useState } from 'react';
import { useXTerm } from 'react-xtermjs';
import { FitAddon } from '@xterm/addon-fit';
import type { Terminal } from '@xterm/xterm';

c.enabled = true;

interface Tools {
  print: (text: string, delay?: number) => Promise<any>;
  println: (text: string, delay?: number) => Promise<any>;
  readline: (prompt?: string, mask?: string) => Promise<string>;
  skyline: (path?: string) => string;
}

export const useTerminal = (
  callback: (t: Tools, instance: Terminal) => any,
) => {
  const { instance, ref } = useXTerm();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!instance || !ref.current) return;

    // set options
    const options = instance.options;
    options.cursorStyle = 'block';
    options.cursorBlink = true;
    options.fontSize = 12;
    options.lineHeight = 1.3;
    options.fontFamily = '"0xProto", Melono, monospace';
    options.theme = {
      background: 'rgba(0,0,0,0)',
      foreground: '#ccc',
      cursor: '#ccc',
      black: '#000',
      white: '#fff',
      red: '#e06c75',
      green: '#98c379',
      yellow: '#e5c07b',
      blue: '#61afef',
      magenta: '#c678dd',
      cyan: '#56b6c2',
      brightBlack: '#5c6370',
      brightRed: '#e06c75',
      brightGreen: '#98c379',
      brightYellow: '#e5c07b',
      brightBlue: '#61afef',
      brightMagenta: '#c678dd',
      brightCyan: '#56b6c2',
      brightWhite: '#ffffff',
      selectionBackground: '#fff',
      selectionForeground: '#000',
    };

    // set addons
    const fitAddon = new FitAddon();
    instance.loadAddon(fitAddon);
    fitAddon.fit();

    // set loaded
    setLoaded(true);

    // on resize
    const FitScreen = () => fitAddon.fit();
    window.addEventListener('resize', FitScreen);
    window.addEventListener('wheel', FitScreen);

    // autofocus
    const timer = setInterval(() => {
      instance.focus();
    }, 100);

    const print = async (text: string, delay = 10) => {
      if (!instance) return;
      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (char === '\n') instance.write('\r\n');
        else instance.write(char);
        delay && await new Promise((resolve) => setTimeout(resolve, delay));
      }
      instance.scrollToBottom();
    };

    const println = async (text: string, delay = 10) => {
      if (!instance) return;
      await print(text, delay);
      instance.write('\r\n');
      instance.scrollToBottom();
      // for (const line of text.split('\n')) {
      //   instance.writeln(line);
      //   delay && await new Promise((resolve) => setTimeout(resolve, delay));
      // }
    };

    const skyline = (path = '~') => {
      const d = new Date();
      const hh = d.getHours().toString().padStart(2, '0');
      const mm = d.getMinutes().toString().padStart(2, '0');
      const ss = d.getSeconds().toString().padStart(2, '0');
      return `${c.blue('#')} ${c.cyan('doctor')} @ ${c.green('TARDIS')} in ${c.yellow(path)} [${hh}:${mm}:${ss}]`;
    }

    const readline = (prompt?: string, mask?: string) => {
      return new Promise<string>(async (resolve) => {
        if (prompt) await print(prompt);
        let text = '';
        const onData = instance.onData((char) => { 
          if (!/[a-zA-Z0-9_]/.test(char)) return;
          instance.write(mask ?? char);
          text += char;
        });
        const onKey = instance.onKey((e) => { 
          const key = e.domEvent.key;
          if (key === 'Enter') {
            instance.write('\r\n');
            onKey.dispose();
            onData.dispose();
            resolve(text);
          } else if (key === 'Backspace') {
            if (text.length > 0) {
              text = text.slice(0, -1);
              instance.write('\b \b');
            }
          }
        });
      });
    }

    const t: Tools = {
      print,
      println,
      readline,
      skyline,
    };

    callback?.(t, instance);

    return () => {
      window.removeEventListener('resize', FitScreen);
      window.removeEventListener('wheel', FitScreen);
      clearInterval(timer);
    }
  }, [instance, ref.current]);

  return {
    ref,
    loaded,
    instance,
  }
}
