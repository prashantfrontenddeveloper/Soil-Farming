/**
 * Logger Utility for Soil Farming Application
 * Logs all important actions including user registration, login, soil posts, etc.
 */

class Logger {
  constructor() {
    this.logs = [];
  }

  /**
   * Format timestamp for logs
   */
  getTimestamp() {
    return new Date().toLocaleString('en-IN', { 
      timeZone: 'Asia/Kolkata' 
    });
  }

  /**
   * Log to console with color coding
   */
  log(level, message, data = {}) {
    const timestamp = this.getTimestamp();
    const logEntry = {
      timestamp,
      level,
      message,
      data,
      userAgent: navigator.userAgent
    };

    this.logs.push(logEntry);

    // Console logging with colors
    const colors = {
      INFO: 'color: #0ea5e9',
      SUCCESS: 'color: #10b981',
      WARNING: 'color: #f59e0b',
      ERROR: 'color: #ef4444',
      DEBUG: 'color: #8b5cf6'
    };

    console.log(
      `%c[${timestamp}] [${level}] ${message}`,
      colors[level] || colors.INFO,
      data
    );
  }

  /**
   * Log info level messages
   */
  info(message, data = {}) {
    this.log('INFO', message, data);
  }

  /**
   * Log success level messages
   */
  success(message, data = {}) {
    this.log('SUCCESS', message, data);
  }

  /**
   * Log warning level messages
   */
  warn(message, data = {}) {
    this.log('WARNING', message, data);
  }

  /**
   * Log error level messages
   */
  error(message, data = {}) {
    this.log('ERROR', message, data);
  }

  /**
   * Log debug level messages
   */
  debug(message, data = {}) {
    this.log('DEBUG', message, data);
  }

  /**
   * Log user authentication actions
   */
  logAuth(action, userId, details = {}) {
    this.success(`User Authentication: ${action}`, {
      userId,
      ...details
    });
  }

  /**
   * Log soil post actions
   */
  logSoilAction(action, soilData = {}) {
    this.info(`Soil Management: ${action}`, soilData);
  }

  /**
   * Log distributor post actions
   */
  logDistributorAction(action, distributorData = {}) {
    this.info(`Distributor Management: ${action}`, distributorData);
  }

  /**
   * Get all logs
   */
  getAllLogs() {
    return this.logs;
  }

  /**
   * Export logs as JSON
   */
  exportLogs() {
    return JSON.stringify(this.logs, null, 2);
  }

  /**
   * Clear logs
   */
  clearLogs() {
    this.logs = [];
    this.info('Logs cleared');
  }
}

// Create singleton instance
export const logger = new Logger();
