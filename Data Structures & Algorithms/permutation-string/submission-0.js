class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length) {
            //cannot have permutation as a substring if substring is larger than target
            return false;
        }

        let permutationChars = {};
        for (let c of s1){
            permutationChars[c] = permutationChars[c] 
                ? permutationChars[c] + 1 
                : 1;
        }


        for (let c of s2) {
            if (permutationChars[c] === undefined) {
                continue;
            }

            if (permutationChars[c] > 0) {
                permutationChars[c]--;
            } else {
                return false;
            }
        }

        for (let f of Object.values(permutationChars)) {
            if (f > 0) {
                return false;
            }
        }

        return true;
    }
}
