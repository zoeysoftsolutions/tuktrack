const IS_DEV = import.meta.env.DEV;

/**
 * Uniform application console tracker structure.
 */
export const logger = {
  info(message, context = '') {
    if (!IS_DEV) return;
    console.log(
      `%c[TukTrack] INFO: ${message}`, 
      'color: #10b981; font-weight: bold;', 
      context
    );
  },

  warn(message, context = '') {
    if (!IS_DEV) return;
    console.warn(
      `%c[TukTrack] WARNING: ${message}`, 
      'color: #f59e0b; font-weight: bold;', 
      context
    );
  },

  error(message, errorObject = '') {
    // Keep errors printing even in production deployments to isolate client side breakages
    console.error(
      `%c[TukTrack] ERROR: ${message}`, 
      'color: #f43f5e; font-weight: bold;', 
      errorObject
    );
  }
};