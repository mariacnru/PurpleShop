const isSafeRedirect = (path) => path && path.startsWith('/') && !path.startsWith('//');

export default isSafeRedirect;
