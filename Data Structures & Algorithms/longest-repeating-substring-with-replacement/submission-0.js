class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let result = 0;
        const charSet = new Set(s);
        for (const c of charSet) {
            let l = 0;
            let count = 0;
            for (let r = 0; r < s.length; r++) {
                if (s[r] === c) {
                    count++;
                }

                //any length not directly attributable to count means
                //it was aided by k+ replacements
                while (r - l +1 - count > k) {
                    //if exceed limit, narrow window
                    if (s[l] === c) {
                        // if narrowing away an actual match, reduce count
                        count--;
                    }
                    l++; //always reduce length by one, may restore replacement use
                }

                result = Math.max(r - l +1, result);
            }
        }

        return result;
    }
}
