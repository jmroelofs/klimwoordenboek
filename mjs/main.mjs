import FlowingColumns from './flowingColumns.mjs';
import activeLink from './activeLink.mjs';
import DeobfuscateLinks from './deobfuscateLinks.mjs';

export default class Main {
    constructor() {
        new FlowingColumns();
        activeLink(document.querySelectorAll('#alphabet a'));
        new DeobfuscateLinks();
    }    
}
