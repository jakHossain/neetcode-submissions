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

        let currIdx = 0;
        let l =0; //track left side of s2 window
        for (let r = 0; r < s2.length; r++) {
            if (s2[r]=== s1[currIdx]){
                if (currIdx === s1.length -1) {
                    //full match case
                    return true;
                }
                currIdx++;
            } else {
                currIdx = 0;
            }
        }

        return false;
    }
}
