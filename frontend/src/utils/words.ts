export const englishWords = [
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'I',
  'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at',
  'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she',
  'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what',
  'so', 'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me',
  'when', 'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know', 'take',
  'people', 'into', 'year', 'your', 'good', 'some', 'could', 'them', 'see', 'other',
  'than', 'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think', 'also',
  'back', 'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well', 'way',
  'even', 'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us'
];

export const uzbekWords = [
  'va', 'bu', 'bir', 'uchun', 'bilan', 'dan', 'ha', 'yoq', 'men', 'sen',
  'u', 'biz', 'siz', 'ular', 'nima', 'qayerda', 'qachon', 'qanday', 'necha', 'necha',
  'kitob', 'uy', 'mashina', 'o\'qish', 'yozish', 'yurish', 'yemak', 'ichmoq', 'suhbat', 'do\'st',
  'ayol', 'erkak', 'bola', 'qiz', 'ota', 'ona', 'aka', 'opa', 'singil', 'og\'ay',
  'dunyo', 'tarix', 'ilim', 'san\'at', 'musiqa', 'sport', 'sayohat', 'teatr', 'kino', 'radio',
  'internet', 'telefon', 'kompyuter', 'dastur', 'tarmoq', 'sahifa', 'link', 'video', 'rasm', 'fayl',
  'hafta', 'oy', 'yil', 'kun', 'kech', 'ertalab', 'tush', 'kechki', 'hozir', 'endi',
  'yaxshi', 'yomon', 'katta', 'kichik', 'uzun', 'qisqa', 'qizil', 'yashil', 'ko\'k', 'sariq'
];

export const quotes = [
  { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
  { text: 'Life is what happens when you\'re busy making other plans.', author: 'John Lennon' },
  { text: 'The future belongs to those who believe in the beauty of their dreams.', author: 'Eleanor Roosevelt' },
  { text: 'It does not matter how slowly you go as long as you do not stop.', author: 'Confucius' },
  { text: 'In the middle of difficulty lies opportunity.', author: 'Albert Einstein' },
  { text: 'O\'zingizni o\'zgartirishingiz mumkin, dunyo o\'zgaradi.', author: 'Mahatma Gandhi' },
  { text: 'Har bir kun yangi boshlanish.', author: 'Anonim' },
  { text: 'Bilim - eng katta boylik.', author: 'Aristotel' }
];

export function generateWords(count: number, lang: 'en' | 'uz' = 'en'): string[] {
  const words = lang === 'en' ? englishWords : uzbekWords;
  const result: string[] = [];
  for (let i = 0; i < count; i++) {
    result.push(words[Math.floor(Math.random() * words.length)]);
  }
  return result;
}

export function getRandomQuote(): { text: string; author: string } {
  return quotes[Math.floor(Math.random() * quotes.length)];
}
