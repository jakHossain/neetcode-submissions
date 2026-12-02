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

        const charFreq = {};
        for (const c of s1) {
            if (charFreq[c] !== undefined) {
                charFreq[c]++;
            } else {
                charFreq[c] = 1;
            }
        }

        let tracker = {...charFreq};
        let l = 0;
        let tracking = false;
        for (let r = 0; r < s2.length; r++) {
            const char = s2[r];
            if (tracker[char] !== undefined) {
                while (tracker[char] === 0) {
                    if (tracker[s2[l]] !== undefined) {
                        tracker[s2[l]]++; //restore count when reducing 
                        //window on already counted char
                    }
                    l++;
                }
                tracker[char]--;
                if (tracking === false) {
                    tracking = true;
                    l = r; //start reference
                }
                if (r - l +1 === s1.length){
                    return true;
                }
            } else {
                //reset tracking
                tracking = false;
                tracker = {...charFreq};
            }
        }

        //check
        return false;
    }
}
