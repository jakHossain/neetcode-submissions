class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const matcher = {
            ")": "(",
            "}" : "{",
            "]": "["
        }

        const stack = [];

        for (const c of s) {
            const isCloseTag = matcher[c];

            if (stack.length > 0 && stack[stack.length -1] === isCloseTag) {
                stack.pop();
            } else  {
                stack.push(c);

            }
        }


        return stack.length === 0;
    }
}
