/**
 * Calculates current using Ohm's Law: I = V / R
 * @param {number} voltage Voltage in Volts
 * @param {number} resistance Resistance in Ohms
 * @returns {number} Current in Amperes
 */
export const calculateCurrent = (voltage, resistance) => {
    if (resistance === 0) return 0; // Avoid division by zero
    return Number((voltage / resistance).toFixed(2));
};

/**
 * Calculates total resistance for series circuit.
 * @param {Array<number>} resistors List of resistance values
 * @returns {number} Total resistance
 */
export const calculateSeriesResistance = (resistors) => {
    return resistors.reduce((a, b) => a + b, 0);
};

/**
 * Calculates total resistance for parallel circuit.
 * @param {Array<number>} resistors List of resistance values
 * @returns {number} Total resistance
 */
export const calculateParallelResistance = (resistors) => {
    const reciprocalSum = resistors.reduce((acc, r) => acc + (1 / r), 0);
    return reciprocalSum === 0 ? 0 : 1 / reciprocalSum;
};
