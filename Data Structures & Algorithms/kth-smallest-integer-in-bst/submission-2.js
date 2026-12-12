/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {
        //need kth smallest, smallest in order
        // so we need in-order traversal
        const toVisit = [];
        //no add root bc we want to visit in orer and root not smallest in bst
        let curr = root;
        while (toVisit.length > 0 || curr !== null) {
            while (curr != null) {
                // push on every left most node to visit
                // last in is the smallest descended of original curr
                toVisit.push(curr);
                curr = curr.left;
            }

            curr = toVisit.pop(); //pulls out smallest not visited
            k--; //decrement smallest processd
            if (k === 0) {
                return curr.val;//found kth smallest
            }
            curr = curr.right; //process right node of current smalelst to extract its deccendents before it in order
        }

        return null;
    }
}
