class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {

        for (let i = 0; i < 9; i++ ) {
            const seen = new Set();
            const row = board[i];
            for (let v of row) {
                if (v === ".") continue;
                if (seen.has(v)) return false;
                seen.add(v);
            }
        }

        for (let i = 0; i < 9; i++) {
            const seen = new Set();
            for (let j = 0; j < 9; j++) {
                const v = board[j][i];
                if (v === ".") continue;
                if (seen.has(v)) return false;
                seen.add(v);
            }
        }

        for (let i = 0; i < 3; i++) {
            let offset = i * 3;
            const seen = new Set();
            for (let r = offset; r < offset + 3; r++) {
                for (let c = offset; c < offset +3; c++) {
                    const v = board[r][c];
                    if (v === ".") continue;
                    if (seen.has(v)) return false;
                    seen.add(v);
                }
            }
        }

        return true;

    }
}
