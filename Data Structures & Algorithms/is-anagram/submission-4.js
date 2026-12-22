class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false;
        const splitS = s.split("");
        splitS.sort();
        const splitT = t.split("");
        splitT.sort();
        return splitS.join("") === splitT.join("");
    }
}
