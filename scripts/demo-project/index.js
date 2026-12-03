// Quiet Form Theme — low-contrast stone palette helpers
import { readFile } from 'node:fs/promises';

const SURFACES = {
  light: '#F1EBE1',
  mid: '#D8D2C7',
  dark: '#171522',
  accent: '#81786D',
};

export class QuietForm {
  constructor(seed = 'stone') {
    this.seed = seed;
    this.forms = ['light', 'mid', 'dark'];
  }

  mix(from, to, ratio = 0.5) {
    const parse = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const [a, b] = [parse(from), parse(to)];
    const blended = a.map((v, i) => Math.round(v + (b[i] - v) * ratio));
    return '#' + blended.map((v) => v.toString(16).padStart(2, '0')).join('');
  }

  async describe(file) {
    const source = await readFile(file, 'utf8');
    return { file, bytes: source.length, forms: this.forms,
             tone: this.mix(SURFACES.light, SURFACES.dark) };
  }
}

const form = new QuietForm();
console.log(await form.describe('palette.json'));
