/**
 * Shared glassmorphism Card container with optional hover lift/glow.
 */
export function Card({ children, hover = true, className = '', as: Component = 'div', ...props }) {
  return (
    <Component
      className={`glass-card rounded-2xl ${hover ? 'glass-card-hover' : ''} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
