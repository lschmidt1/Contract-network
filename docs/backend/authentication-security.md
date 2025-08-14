# Authentication & Security System

## 🔐 **Overview**

Our authentication system implements a **hybrid approach** using **HttpOnly cookies** for access tokens and **localStorage** for refresh tokens. This provides maximum security while maintaining a seamless user experience.

## 🏗️ **Architecture**

### **Token Strategy:**
- **Access Token**: Short-lived (15 minutes) → HttpOnly Cookie
- **Refresh Token**: Long-lived (7-30 days) → localStorage
- **Automatic Refresh**: Seamless token renewal without user interruption

### **Security Benefits:**
- ✅ **XSS Protection**: Access tokens not accessible via JavaScript
- ✅ **CSRF Protection**: SameSite cookies prevent cross-site requests
- ✅ **Automatic Expiration**: Short-lived access tokens limit damage window
- ✅ **Secure Refresh**: Long-lived refresh tokens for seamless UX

## 🔄 **How It Works**

### **1. User Login/Registration**
```javascript
// Frontend sends credentials
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}

// Backend response
{
  "success": true,
  "data": {
    "user": { /* user profile */ },
    "refreshToken": "rt_abc123...", // Only this in response
    "expiresIn": "15m"
  }
}

// Backend sets HttpOnly cookie automatically
Set-Cookie: accessToken=eyJ...; HttpOnly; Secure; SameSite=Strict; Max-Age=900
```

### **2. API Requests**
```javascript
// Frontend makes API request
GET /api/auth/profile

// Browser automatically sends HttpOnly cookie
Cookie: accessToken=eyJ...

// No JavaScript access to access token (security!)
// console.log(document.cookie) // Won't show accessToken
```

### **3. Token Refresh (Automatic)**
```javascript
// When access token expires (401 response)
// Frontend automatically uses refresh token
POST /api/auth/refresh
{
  "refreshToken": "rt_abc123..."
}

// Backend sets new HttpOnly cookie
Set-Cookie: accessToken=eyJ...; HttpOnly; Secure; SameSite=Strict; Max-Age=900

// Response includes new refresh token
{
  "success": true,
  "data": {
    "refreshToken": "rt_def456...",
    "expiresIn": "15m"
  }
}
```

## 🛠️ **Implementation Details**

### **Backend Configuration**

#### **Cookie Settings:**
```javascript
res.cookie('accessToken', accessToken, {
  httpOnly: true,                    // Not accessible via JavaScript
  secure: process.env.NODE_ENV === 'production', // HTTPS only in production
  sameSite: 'strict',               // Prevents CSRF attacks
  maxAge: 15 * 60 * 1000,          // 15 minutes
  path: '/'                         // Cookie path
});
```

#### **CORS Configuration:**
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true  // Important: Allows cookies to be sent
}));
```

#### **Cookie Parser:**
```javascript
import cookieParser from 'cookie-parser';
app.use(cookieParser()); // Parse cookies from requests
```

### **Frontend Configuration**

#### **Axios Setup:**
```javascript
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Important: Allows cookies to be sent
});
```

#### **Token Storage:**
```javascript
// Only store refresh token in localStorage
localStorage.setItem('refreshToken', refreshToken);

// Access token is automatically handled by HttpOnly cookie
// No manual token management needed!
```

## 🔒 **Security Features**

### **XSS Protection**
- **Access tokens** stored in HttpOnly cookies
- **Not accessible** via `document.cookie` or JavaScript
- **Malicious scripts** cannot steal access tokens

### **CSRF Protection**
- **SameSite=Strict** prevents cross-site requests
- **Automatic browser protection** against CSRF attacks

### **Token Expiration**
- **Access tokens**: 15 minutes (short-lived)
- **Refresh tokens**: 7-30 days (long-lived)
- **Automatic refresh** maintains user session

### **Secure Headers**
```javascript
// Helmet.js provides additional security
app.use(helmet());
```

## 🚨 **Security Risks Addressed**

### **Before (localStorage only):**
```javascript
// ❌ Vulnerable to XSS
const token = localStorage.getItem('accessToken');
// Malicious script could steal this token
```

### **After (HttpOnly cookies):**
```javascript
// ✅ Protected from XSS
// Access token automatically sent via HttpOnly cookie
// No JavaScript access possible
```

## 📊 **Comparison: localStorage vs Cookies**

| Feature | localStorage | HttpOnly Cookies |
|---------|-------------|------------------|
| **XSS Protection** | ❌ Vulnerable | ✅ Protected |
| **CSRF Protection** | ❌ Vulnerable | ✅ Protected |
| **Automatic Expiration** | ❌ Manual cleanup | ✅ Automatic |
| **JavaScript Access** | ✅ Available | ❌ Not accessible |
| **Storage Size** | ✅ 5-10MB | ❌ 4KB limit |
| **Cross-Origin** | ✅ Available | ⚠️ Configurable |

## 🔧 **Best Practices**

### **Development:**
1. **Use HTTPS** in production
2. **Set secure flags** for cookies in production
3. **Implement proper CORS** configuration
4. **Use environment variables** for sensitive config

### **Production:**
1. **Enable HTTPS** (required for secure cookies)
2. **Set secure: true** for all cookies
3. **Configure proper domains** for cookies
4. **Monitor token refresh** patterns

## 🧪 **Testing**

### **Verify Cookie Security:**
```javascript
// In browser console
console.log(document.cookie); // Should NOT show accessToken
console.log(localStorage.getItem('refreshToken')); // Should show refresh token
```

### **Test Token Refresh:**
1. Wait 15 minutes for access token to expire
2. Make API request
3. Verify automatic refresh works
4. Check new cookies are set

## 📚 **Related Documentation**

- [Backend Architecture](./backend-architecture.md)
- [API Testing Guide](./api-testing-postman.md)
- [Database Setup](./database-setup.md)
- [Frontend Authentication](./frontend-auth.md)

---

*Last Updated: Secure Authentication Implementation Complete*
