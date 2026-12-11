class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        const encoded = [];
        for (const s of strs) {
            encoded.push(s.length, "#", s);
        }

        return encoded.join("");

    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const results = [];

        let readOffset = 0;
        while (readOffset < str.length) {
            let localOffset = readOffset;
            while(str[localOffset] !== "#") {
                localOffset++;
            }

            const strLen = +str.slice(readOffset, localOffset);
            const endPos = localOffset + strLen +1;
            results.push(str.slice(localOffset + 1, endPos));
            readOffset = endPos;
        }

        return results;
    }
}
