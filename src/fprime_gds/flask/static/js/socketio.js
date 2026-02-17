/**
 * socketio.js:
 *
 * Initializes and exports the Socket.IO client connection. The socket.io.min.js library is loaded as a global script
 * (exposing the `io` function) and this module wraps it for use by ES module consumers like the datastore.
 *
 * @author fprime-gds
 */

/**
 * Connect to the Socket.IO server at the same origin. The `io()` global is provided by socket.io.min.js loaded in
 * index.html. No explicit URL is needed; it defaults to the page origin.
 */
export const socket = io();
