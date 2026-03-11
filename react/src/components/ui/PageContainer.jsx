/**
 * PageContainer (deprecated - use ContentWrapper instead)
 * Kept for backwards compatibility
 */
const PageContainer = ({ children }) => {
  return (
    <div className="w-full mx-auto px-6 py-8 max-w-7xl">
      {children}
    </div>
  );
};

export default PageContainer;