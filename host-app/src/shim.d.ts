// shim.d.ts (or mf-declarations.d.ts)
declare module 'mf1/AccountOverview' {
  const Component: React.ComponentType;
  export default Component;
}

declare module 'mf2/TransactionHistory' {
  const Component: React.ComponentType;
  export default Component;
}

declare module 'ui-kit/CustomButton' {
  import { ComponentType } from 'react';

  const Button: ComponentType<any>;
  
  export default Button;
}
        
declare module 'ui-kit/Navbar' {
  import { ComponentType } from 'react';
  const Navbar: ComponentType<any>;
  export default Navbar;
}

declare module 'ui-kit/Footer' {
  import { ComponentType } from 'react';
  const Footer: ComponentType<any>;
  export default Footer;
}  
