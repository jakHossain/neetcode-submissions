class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {

        const unq = new Set(s.split(""));
        let longest = 0;
        
        for (const c of unq) {
            let actualMatchCount = 0;
            let l = 0;

            for (let r = 0; r < s.length; r++) {
                if (s[r] === c) {
                    actualMatchCount++;
                }

                while ((r -l +1) - actualMatchCount > k) {
                    if (s[l] === c) actualMatchCount--;
                    l++;
                }

                longest= Math.max(longest, r-l +1);
            }
        }

        return longest;

    }
}
