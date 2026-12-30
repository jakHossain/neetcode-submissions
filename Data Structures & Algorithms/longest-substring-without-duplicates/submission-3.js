class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let len = 0;

        let l = 0;
        let r = l;

        const seen = new Set();
        while (r < s.length) {
            const char = s[r];
            while (seen.has(char)){
                seen.delete(s[l]);
                l++;
            }

            seen.add(char);
            len = Math.max(len, r -l +1);
            r++;  
        }

        return len;
    }
}
