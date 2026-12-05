class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false;
        const s1 = s.split('').sort().join('');
        const s2 = t.split('').sort().join('');
        
        return s1 === s2;
    }
}
