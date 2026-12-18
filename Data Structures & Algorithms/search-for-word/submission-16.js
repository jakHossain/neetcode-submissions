class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        const ROWS = board.length;
        const COLS = board[0].length;

        const directions = [
            [0, 1],
            [0,-1],
            [1, 0],
            [-1,0],
        ]

        function dfs(r,c, wIdx) {
            if (wIdx === word.length) {
                return true;
            }

            if (r < 0 || c < 0 || r >= ROWS || c >= COLS || board[r][c] === "") {
                return false;
            }

            const toMatch = word[wIdx];
            const nextChar = board[r][c]

            if (toMatch === nextChar) {
                //continue dfs
                board[r][c] = "";
                const found = directions.some(([rMod, cMod]) => dfs(r + rMod, c + cMod, wIdx+ 1));
                board[r][c] = nextChar;
                return found;
            }

        }

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (dfs(r,c, 0)) {
                    return true;
                }
            }
        }

        return false;
    }
}
