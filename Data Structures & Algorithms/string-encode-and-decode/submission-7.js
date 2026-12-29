class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        const toStitch = [];

        for (const s of strs) {
            toStitch.push(s.length + "#");
            toStitch.push(s);
        }

        return toStitch.join("");
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const res = [];
        let ptr = 0;
        const len = str.length;
        while (ptr < len) {
            let sepOffset = 0;
            while (str[ptr + sepOffset] != "#") {
                sepOffset++;
            }

            const strLen = +(str.slice(ptr, ptr + sepOffset));
            ptr += sepOffset +1; // move to one past sep, start of str
            res.push(str.slice(ptr, ptr+strLen));
            ptr += strLen;
        }

        return res;

    }
}
