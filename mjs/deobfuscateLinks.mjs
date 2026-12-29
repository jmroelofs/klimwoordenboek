import table from '../json/rotTable.json' with { type: 'json' };

export default class deobfuscateLinks {
    constructor() {
            document.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]')
        .forEach(mailLink => mailLink.href = mailLink.href
            .replace(
                /(?<=mailto:|tel:).*/,
                source => [...source].map(char => table[char] ?? char).join('')
        ));
    }
}
