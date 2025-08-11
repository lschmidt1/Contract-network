# 🧪 **API Testing with Postman - Professional Guide**

This guide covers professional API testing using Postman, the industry-standard tool for API development and testing.

## 📚 **Table of Contents**
- [Why Postman Instead of Curl](#why-postman-instead-of-curl)
- [Postman Setup](#postman-setup)
- [Creating Collections](#creating-collections)
- [Environment Variables](#environment-variables)
- [Writing Tests](#writing-tests)
- [Running Tests](#running-tests)
- [Professional Testing Workflow](#professional-testing-workflow)
- [Real Examples from Our Project](#real-examples-from-our-project)

---

## 🎯 **Why Postman Instead of Curl**

### **Curl Limitations**
```bash
# Curl is great for quick tests, but limited:
curl -X POST http://localhost:3001/api/workers \
  -H "Content-Type: application/json" \
  -d '{"firstName": "Test", "lastName": "Worker"}'

# Problems:
# ❌ No request history
# ❌ Hard to organize tests
# ❌ No visual response formatting
# ❌ Difficult to share with team
# ❌ No automated testing
# ❌ No environment variables
```

### **Postman Advantages**
- ✅ **Visual Interface** - Easy to use and understand
- ✅ **Request Collections** - Organize tests by feature
- ✅ **Environment Variables** - Switch between dev/staging/prod
- ✅ **Automated Testing** - Write tests that run automatically
- ✅ **Team Collaboration** - Share collections with others
- ✅ **API Documentation** - Generate docs from your tests
- ✅ **Response Validation** - Check data structure automatically

---

## 🏗️ **Postman Setup**

### **1. Installation**
1. Download from [postman.com/downloads](https://www.postman.com/downloads/)
2. Install and launch the application
3. Create a free account (optional but recommended)

### **2. Create Collection**
1. Click **"Collections"** in left sidebar
2. Click **"+"** (New Collection)
3. Name: **"Contract Network API"**
4. Description: **"Worker registration platform API testing"**

### **3. Collection Structure**
```
📁 Contract Network API
├── 🏥 Health & Status
│   ├── Health Check
│   └── API Info
├── 👷 Workers
│   ├── Get All Workers
│   ├── Get Worker by ID
│   ├── Create Worker
│   └── Get Worker Services
└── 🔐 Authentication (Future)
    ├── Login
    └── Register
```

---

## 🔧 **Environment Variables**

### **Create Environment**
1. Click **"Environments"** in left sidebar
2. Click **"+"** (New Environment)
3. Name: **"Local Development"**

### **Environment Variables**
```
VARIABLE NAME    | INITIAL VALUE           | CURRENT VALUE
BASE_URL         | http://localhost:3001   | http://localhost:3001
API_VERSION      | /api                    | /api
PORT             | 3001                    | 3001
```

### **Using Variables**
```
URL: {{BASE_URL}}{{API_VERSION}}/workers
Headers: Authorization: Bearer {{authToken}}
Body: {"userId": "{{lastCreatedUserId}}"}
```

---

## 📝 **Writing Tests**

### **Tests Tab Location**
1. **Click on any request** in your collection
2. **Look at bottom section** for tabs
3. **Click on "Tests" tab** (6th tab from left)

### **Test Code Structure**
```javascript
// Test 1: Check status code
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

// Test 2: Check response structure
pm.test("Response has correct structure", function () {
    const response = pm.response.json();
    pm.expect(response).to.have.property('data');
    pm.expect(response.data).to.be.an('array');
});

// Test 3: Check response time
pm.test("Response time is acceptable", function () {
    pm.expect(pm.response.responseTime).to.be.below(500);
});
```

---

## 🚀 **Running Tests**

### **Method 1: Single Request**
1. **Select your request**
2. **Click "Send"** button
3. **Tests run automatically** after response
4. **Check "Test Results"** tab below response

### **Method 2: Collection Runner**
1. **Right-click on collection**
2. **Select "Run collection"**
3. **Choose requests** to run
4. **Click "Run Contract Network API"**
5. **All tests run automatically**

### **Test Results Display**
```
┌─────────────────────────────────────────────────────────┐
│ Test Results                                            │
├─────────────────────────────────────────────────────────┤
│ ✅ Status code is 200                                   │
│ ✅ Response has correct structure                       │
│ ✅ Response time is acceptable                          │
│ ✅ Response is JSON                                     │
│ ✅ Status is OK                                         │
│                                                         │
│ 5/5 tests passed                                       │
└─────────────────────────────────────────────────────────┘
```

---

## 💼 **Professional Testing Workflow**

### **Phase 1: Development Testing**
```
1. Create request in Postman
2. Test manually with "Send"
3. Add automated tests in Tests tab
4. Validate response structure
5. Test edge cases and errors
```

### **Phase 2: Automated Testing**
```
1. Run collection with all tests
2. Check test coverage
3. Fix failing tests
4. Add more comprehensive tests
5. Integrate with CI/CD pipeline
```

### **Phase 3: Production Monitoring**
```
1. Monitor API health
2. Track response times
3. Alert on failures
4. Generate reports
5. Share with team
```

---

## 🎯 **Real Examples from Our Project**

### **Health Check Request**
```
Method: GET
URL: {{BASE_URL}}/health
Name: Health Check
```

**Tests:**
```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response has correct structure", function () {
    const response = pm.response.json();
    pm.expect(response).to.have.property('status');
    pm.expect(response.status).to.eql('OK');
});

pm.test("Response time is acceptable", function () {
    pm.expect(pm.response.responseTime).to.be.below(500);
});
```

### **Get All Workers Request**
```
Method: GET
URL: {{BASE_URL}}{{API_VERSION}}/workers
Name: Get All Workers
```

**Tests:**
```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response has workers array", function () {
    const response = pm.response.json();
    pm.expect(response).to.have.property('data');
    pm.expect(response.data).to.be.an('array');
});

pm.test("Workers have required fields", function () {
    const response = pm.response.json();
    if (response.data.length > 0) {
        const worker = response.data[0];
        pm.expect(worker).to.have.property('id');
        pm.expect(worker).to.have.property('businessName');
        pm.expect(worker).to.have.property('hourlyRate');
    }
});
```

### **Create Worker Request**
```
Method: POST
URL: {{BASE_URL}}{{API_VERSION}}/workers
Name: Create Worker
Headers: Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "firstName": "Carlos",
  "lastName": "Martínez",
  "email": "carlos@example.com",
  "dni": "87654321",
  "businessName": "Carlos Plomería",
  "description": "Servicios de plomería profesional",
  "hourlyRate": 2000,
  "services": ["Plumber"],
  "address": "Av. Corrientes 123",
  "city": "Buenos Aires",
  "province": "Buenos Aires",
  "postalCode": "1001"
}
```

**Tests:**
```javascript
pm.test("Status code is 201", function () {
    pm.response.to.have.status(201);
});

pm.test("Worker created successfully", function () {
    const response = pm.response.json();
    pm.expect(response).to.have.property('data');
    pm.expect(response.data).to.have.property('id');
    pm.expect(response.data.businessName).to.eql('Carlos Plomería');
});

// Store the created worker ID for future tests
if (pm.response.code === 201) {
    const response = pm.response.json();
    pm.environment.set("lastCreatedWorkerId", response.data.id);
}
```

---

## 💡 **Pro Tips for Professional Testing**

### **1. Test Order Matters**
```javascript
// Always test status code first
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

// Then test response structure
pm.test("Response has required fields", function () {
    const response = pm.response.json();
    pm.expect(response).to.have.property('data');
});
```

### **2. Use Environment Variables Dynamically**
```javascript
// Set variables for other requests
pm.environment.set("authToken", pm.response.json().token);
pm.environment.set("userId", pm.response.json().user.id);
pm.environment.set("lastResponseTime", pm.response.responseTime);
```

### **3. Chain Requests**
```javascript
// Create a worker, then immediately test getting it
pm.environment.set("testWorkerId", pm.response.json().data.id);
```

### **4. Test Error Cases**
```javascript
// Test for 400 Bad Request
pm.test("Bad request returns 400", function () {
    pm.response.to.have.status(400);
});

// Test for 404 Not Found
pm.test("Not found returns 404", function () {
    pm.response.to.have.status(404);
});
```

### **5. Response Validation**
```javascript
// Validate JSON schema
pm.test("Response matches expected schema", function () {
    const schema = {
        "type": "object",
        "properties": {
            "success": {"type": "boolean"},
            "data": {"type": "array"}
        },
        "required": ["success", "data"]
    };
    
    pm.response.to.have.jsonSchema(schema);
});
```

---

## 🔍 **Troubleshooting Common Issues**

### **Issue 1: Can't Find Tests Tab**
- **Solution**: Make sure request is **fully expanded**
- **Look for**: Small arrow to expand request details

### **Issue 2: Tests Not Running**
- **Solution**: Tests only run when you **click "Send"**
- **Check**: Make sure you're in Tests tab, not Pre-request Script

### **Issue 3: Tests Showing Errors**
- **Solution**: Check **Console tab** for JavaScript errors
- **Common fix**: Make sure JSON response is valid

### **Issue 4: Environment Variables Not Working**
- **Solution**: Check environment is **selected** in dropdown
- **Verify**: Variables are set correctly in environment

---

## 🚀 **Next Steps**

### **Immediate Actions**
1. ✅ **Set up Postman** with our collection
2. ✅ **Test all endpoints** systematically
3. ✅ **Add comprehensive tests** for each endpoint
4. ✅ **Validate responses** match expected structure

### **Advanced Features**
1. **Pre-request Scripts** - Set up data before requests
2. **Collection Variables** - Share data between requests
3. **Test Reports** - Generate detailed test results
4. **CI/CD Integration** - Run tests automatically

### **Team Collaboration**
1. **Export Collection** - Share with team members
2. **Import Collection** - Use in different environments
3. **Version Control** - Track collection changes
4. **Documentation** - Generate API docs from tests

---

## 📖 **Related Documentation**
- [Backend Architecture Guide](../learning/backend-architecture.md)
- [Worker API Documentation](../api/worker-api.md)
- [Running Backend Guide](./running-backend.md)
- [Learning Journal](../learning/learning-journal.md)

---

*This Postman testing guide reflects professional API development practices used in enterprise environments.*
