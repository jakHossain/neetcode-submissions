class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        const seenMap = new Map();

        let l = 0;
        let r = 0;
        while (r < s.length) {
            const char  = s[r];
            if (seenMap.has(char)) {
                l = seenMap.get(char) +1;
            } 
            

            r++;
        }
    }
}
