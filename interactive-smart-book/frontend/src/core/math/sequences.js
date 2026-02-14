/**
 * Generates an Arithmetic Progression sequence.
 * @param {number} a First term
 * @param {number} d Common difference
 * @param {number} n Number of terms
 * @returns {Array<number>} The sequence
 */
export const generateAPSequence = (a, d, n) => {
    const sequence = [];
    for (let i = 0; i < n; i++) {
        sequence.push(a + (i * d));
    }
    return sequence;
};

/**
 * Calculates the nth term of an AP.
 * @param {number} a First term
 * @param {number} d Common difference
 * @param {number} n Term position (1-based)
 * @returns {number} The nth term
 */
export const calculateNthTerm = (a, d, n) => {
    return a + (n - 1) * d;
};

/**
 * Calculates the sum of n terms of an AP.
 * @param {number} a First term
 * @param {number} d Common difference
 * @param {number} n Number of terms
 * @returns {number} The sum
 */
export const calculateSum = (a, d, n) => {
    return (n / 2) * (2 * a + (n - 1) * d);
};
