interface User {
  id?: number;
  name?: string;
  email?: string;
  phone?: string;
  userType?: 'customer' | 'driver' | 'business_owner';
}

export default User;
