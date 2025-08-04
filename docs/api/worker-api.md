# 👷 Worker API Documentation

This document provides comprehensive documentation for all worker-related API endpoints in the Worker Registration Platform.

## 🚀 Base URL

```
http://localhost:3001/api/workers
```

## 📋 API Endpoints Overview

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `POST` | `/register` | Register a new worker | Public |
| `GET` | `/` | Get all workers with filters | Public |
| `GET` | `/services` | Get service categories | Public |
| `GET` | `/:id` | Get worker by ID | Public |
| `PUT` | `/:id` | Update worker profile | Private |

## 🔧 Authentication

Currently, most endpoints are public for development. Authentication will be added in future phases.

## 📝 Request/Response Format

### Success Response Format
```json
{
  "success": true,
  "data": { ... },
  "timestamp": "2024-08-04T22:00:00.000Z"
}
```

### Error Response Format
```json
{
  "success": false,
  "error": {
    "message": "Error description",
    "statusCode": 400,
    "timestamp": "2024-08-04T22:00:00.000Z"
  }
}
```

---

## 🆕 Register Worker

**Register a new worker on the platform**

### Endpoint
```
POST /api/workers/register
```

### Request Body
```json
{
  "firstName": "Juan",
  "lastName": "Pérez",
  "email": "juan.perez@email.com",
  "phone": "+54 9 11 1234-5678",
  "dni": "12345678",
  "businessName": "Juan Electricista",
  "description": "Electricista profesional con 10 años de experiencia",
  "address": "Av. Corrientes 1234",
  "city": "Buenos Aires",
  "province": "Buenos Aires",
  "postalCode": "1043",
  "services": ["electrician"],
  "hourlyRate": 2500,
  "availability": {
    "monday": [
      {
        "startTime": "08:00",
        "endTime": "18:00",
        "isAvailable": true
      }
    ],
    "tuesday": [
      {
        "startTime": "08:00",
        "endTime": "18:00",
        "isAvailable": true
      }
    ],
    "wednesday": [
      {
        "startTime": "08:00",
        "endTime": "18:00",
        "isAvailable": true
      }
    ],
    "thursday": [
      {
        "startTime": "08:00",
        "endTime": "18:00",
        "isAvailable": true
      }
    ],
    "friday": [
      {
        "startTime": "08:00",
        "endTime": "18:00",
        "isAvailable": true
      }
    ],
    "saturday": [
      {
        "startTime": "08:00",
        "endTime": "14:00",
        "isAvailable": true
      }
    ],
    "sunday": [
      {
        "startTime": "09:00",
        "endTime": "13:00",
        "isAvailable": false
      }
    ]
  }
}
```

### Response (201 Created)
```json
{
  "success": true,
  "data": {
    "worker": {
      "id": "worker_1733347200000",
      "userId": "user_1733347200000",
      "businessName": "Juan Electricista",
      "description": "Electricista profesional con 10 años de experiencia",
      "phone": "+54 9 11 1234-5678",
      "address": "Av. Corrientes 1234",
      "city": "Buenos Aires",
      "province": "Buenos Aires",
      "postalCode": "1043",
      "hourlyRate": 2500,
      "isVerified": false,
      "isAvailable": true,
      "totalReviews": 0,
      "verificationLevel": "pending",
      "services": [
        {
          "id": "service_1733347200000_0.123456789",
          "workerId": "worker_1733347200000",
          "category": "electrician",
          "experienceYears": 0,
          "isVerified": false
        }
      ],
      "availability": { ... },
      "createdAt": "2024-08-04T22:00:00.000Z",
      "updatedAt": "2024-08-04T22:00:00.000Z"
    },
    "message": "Worker registered successfully. Please complete verification to start receiving job requests."
  },
  "timestamp": "2024-08-04T22:00:00.000Z"
}
```

### Validation Errors (400 Bad Request)
```json
{
  "success": false,
  "error": {
    "message": "First name and last name are required",
    "statusCode": 400,
    "timestamp": "2024-08-04T22:00:00.000Z"
  }
}
```

---

## 📋 Get Workers

**Get all workers with optional filtering and pagination**

### Endpoint
```
GET /api/workers
```

### Query Parameters

| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `service` | string | Service category filter | `electrician` |
| `city` | string | City filter | `Buenos Aires` |
| `province` | string | Province filter | `Buenos Aires` |
| `radius` | number | Search radius in km | `10` |
| `minPrice` | number | Minimum hourly rate | `2000` |
| `maxPrice` | number | Maximum hourly rate | `5000` |
| `rating` | number | Minimum rating | `4` |
| `verified` | boolean | Filter by verification status | `true` |
| `page` | number | Page number for pagination | `1` |
| `limit` | number | Number of results per page | `10` |

### Example Request
```
GET /api/workers?service=electrician&city=Buenos Aires&minPrice=2000&maxPrice=3000&verified=true&page=1&limit=10
```

### Response (200 OK)
```json
{
  "success": true,
  "data": [
    {
      "id": "worker_1",
      "userId": "user_1",
      "businessName": "Juan Electricista",
      "description": "Electricista profesional con 10 años de experiencia",
      "phone": "+54 9 11 1234-5678",
      "address": "Av. Corrientes 1234",
      "city": "Buenos Aires",
      "province": "Buenos Aires",
      "postalCode": "1043",
      "hourlyRate": 2500,
      "isVerified": true,
      "isAvailable": true,
      "rating": 4.8,
      "totalReviews": 45,
      "verificationLevel": "verified",
      "services": [
        {
          "id": "service_1",
          "workerId": "worker_1",
          "category": "electrician",
          "experienceYears": 10,
          "isVerified": true
        }
      ],
      "availability": { ... },
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-08-04T22:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 2,
    "totalPages": 1
  },
  "timestamp": "2024-08-04T22:00:00.000Z"
}
```

---

## 🏷️ Get Service Categories

**Get all available service categories**

### Endpoint
```
GET /api/workers/services
```

### Response (200 OK)
```json
{
  "success": true,
  "data": [
    {
      "value": "electrician",
      "label": "Electricista",
      "description": "Instalaciones eléctricas, reparaciones y mantenimiento"
    },
    {
      "value": "plumber",
      "label": "Plomero",
      "description": "Reparaciones de plomería, instalaciones y mantenimiento"
    },
    {
      "value": "carpenter",
      "label": "Carpintero",
      "description": "Trabajos de carpintería, muebles y reparaciones"
    },
    {
      "value": "painter",
      "label": "Pintor",
      "description": "Pintura interior y exterior, decoración"
    },
    {
      "value": "mason",
      "label": "Albañil",
      "description": "Construcción, albañilería y reparaciones"
    },
    {
      "value": "cleaning",
      "label": "Limpieza",
      "description": "Servicios de limpieza residencial y comercial"
    },
    {
      "value": "gardening",
      "label": "Jardinería",
      "description": "Jardinería, paisajismo y mantenimiento de exteriores"
    },
    {
      "value": "appliance_repair",
      "label": "Reparación de Electrodomésticos",
      "description": "Reparación de electrodomésticos y equipos"
    },
    {
      "value": "air_conditioning",
      "label": "Aire Acondicionado",
      "description": "Instalación y mantenimiento de aire acondicionado"
    },
    {
      "value": "security",
      "label": "Seguridad",
      "description": "Sistemas de seguridad y vigilancia"
    },
    {
      "value": "moving",
      "label": "Mudanzas",
      "description": "Servicios de mudanza y traslado"
    }
  ],
  "timestamp": "2024-08-04T22:00:00.000Z"
}
```

---

## 👤 Get Worker by ID

**Get detailed information about a specific worker**

### Endpoint
```
GET /api/workers/:id
```

### Path Parameters

| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `id` | string | Worker ID | `worker_1` |

### Example Request
```
GET /api/workers/worker_1
```

### Response (200 OK)
```json
{
  "success": true,
  "data": {
    "id": "worker_1",
    "userId": "user_1",
    "businessName": "Juan Electricista",
    "description": "Electricista profesional con 10 años de experiencia en instalaciones residenciales y comerciales. Especializado en instalaciones eléctricas, reparaciones y mantenimiento.",
    "phone": "+54 9 11 1234-5678",
    "address": "Av. Corrientes 1234",
    "city": "Buenos Aires",
    "province": "Buenos Aires",
    "postalCode": "1043",
    "latitude": -34.6037,
    "longitude": -58.3816,
    "hourlyRate": 2500,
    "isVerified": true,
    "isAvailable": true,
    "rating": 4.8,
    "totalReviews": 45,
    "verificationLevel": "verified",
    "services": [
      {
        "id": "service_1",
        "workerId": "worker_1",
        "category": "electrician",
        "experienceYears": 10,
        "certificationUrl": "https://example.com/certification.pdf",
        "isVerified": true
      }
    ],
    "availability": { ... },
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-08-04T22:00:00.000Z"
  },
  "timestamp": "2024-08-04T22:00:00.000Z"
}
```

### Error Response (404 Not Found)
```json
{
  "success": false,
  "error": {
    "message": "Worker not found",
    "statusCode": 404,
    "timestamp": "2024-08-04T22:00:00.000Z"
  }
}
```

---

## ✏️ Update Worker

**Update worker profile information**

### Endpoint
```
PUT /api/workers/:id
```

### Path Parameters

| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `id` | string | Worker ID | `worker_1` |

### Request Body
```json
{
  "businessName": "Juan Electricista Profesional",
  "description": "Updated description with more details",
  "hourlyRate": 2800,
  "isAvailable": true
}
```

### Response (200 OK)
```json
{
  "success": true,
  "data": {
    "message": "Worker profile updated successfully",
    "workerId": "worker_1"
  },
  "timestamp": "2024-08-04T22:00:00.000Z"
}
```

---

## 🔍 Service Categories Reference

### Available Service Categories

| Value | Label (Spanish) | Description |
|-------|-----------------|-------------|
| `electrician` | Electricista | Instalaciones eléctricas, reparaciones y mantenimiento |
| `plumber` | Plomero | Reparaciones de plomería, instalaciones y mantenimiento |
| `carpenter` | Carpintero | Trabajos de carpintería, muebles y reparaciones |
| `painter` | Pintor | Pintura interior y exterior, decoración |
| `mason` | Albañil | Construcción, albañilería y reparaciones |
| `cleaning` | Limpieza | Servicios de limpieza residencial y comercial |
| `gardening` | Jardinería | Jardinería, paisajismo y mantenimiento de exteriores |
| `appliance_repair` | Reparación de Electrodomésticos | Reparación de electrodomésticos y equipos |
| `air_conditioning` | Aire Acondicionado | Instalación y mantenimiento de aire acondicionado |
| `security` | Seguridad | Sistemas de seguridad y vigilancia |
| `moving` | Mudanzas | Servicios de mudanza y traslado |

### Verification Levels

| Level | Description |
|-------|-------------|
| `pending` | Just registered, no verification |
| `basic` | ID verified |
| `verified` | Documents checked |
| `premium` | Background check passed |

---

## 🧪 Testing Examples

### Using cURL

#### Register a new worker
```bash
curl -X POST http://localhost:3001/api/workers/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Juan",
    "lastName": "Pérez",
    "email": "juan.perez@email.com",
    "phone": "+54 9 11 1234-5678",
    "dni": "12345678",
    "businessName": "Juan Electricista",
    "description": "Electricista profesional con 10 años de experiencia",
    "address": "Av. Corrientes 1234",
    "city": "Buenos Aires",
    "province": "Buenos Aires",
    "postalCode": "1043",
    "services": ["electrician"],
    "hourlyRate": 2500,
    "availability": {
      "monday": [{"startTime": "08:00", "endTime": "18:00", "isAvailable": true}],
      "tuesday": [{"startTime": "08:00", "endTime": "18:00", "isAvailable": true}],
      "wednesday": [{"startTime": "08:00", "endTime": "18:00", "isAvailable": true}],
      "thursday": [{"startTime": "08:00", "endTime": "18:00", "isAvailable": true}],
      "friday": [{"startTime": "08:00", "endTime": "18:00", "isAvailable": true}],
      "saturday": [{"startTime": "08:00", "endTime": "14:00", "isAvailable": true}],
      "sunday": [{"startTime": "09:00", "endTime": "13:00", "isAvailable": false}]
    }
  }'
```

#### Get all workers
```bash
curl http://localhost:3001/api/workers
```

#### Get service categories
```bash
curl http://localhost:3001/api/workers/services
```

#### Get worker by ID
```bash
curl http://localhost:3001/api/workers/worker_1
```

### Using JavaScript/Fetch

```javascript
// Register a worker
const response = await fetch('http://localhost:3001/api/workers/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    firstName: 'Juan',
    lastName: 'Pérez',
    email: 'juan.perez@email.com',
    phone: '+54 9 11 1234-5678',
    dni: '12345678',
    businessName: 'Juan Electricista',
    description: 'Electricista profesional con 10 años de experiencia',
    address: 'Av. Corrientes 1234',
    city: 'Buenos Aires',
    province: 'Buenos Aires',
    postalCode: '1043',
    services: ['electrician'],
    hourlyRate: 2500,
    availability: {
      monday: [{ startTime: '08:00', endTime: '18:00', isAvailable: true }],
      tuesday: [{ startTime: '08:00', endTime: '18:00', isAvailable: true }],
      wednesday: [{ startTime: '08:00', endTime: '18:00', isAvailable: true }],
      thursday: [{ startTime: '08:00', endTime: '18:00', isAvailable: true }],
      friday: [{ startTime: '08:00', endTime: '18:00', isAvailable: true }],
      saturday: [{ startTime: '08:00', endTime: '14:00', isAvailable: true }],
      sunday: [{ startTime: '09:00', endTime: '13:00', isAvailable: false }]
    }
  })
});

const data = await response.json();
console.log(data);
```

---

## 🚀 Next Steps

1. **Database Integration** - Connect to PostgreSQL with Prisma
2. **Authentication** - Add JWT-based authentication
3. **File Upload** - Add document upload functionality
4. **Validation** - Add comprehensive input validation
5. **Testing** - Add unit and integration tests
6. **Rate Limiting** - Add API rate limiting
7. **Caching** - Add Redis caching for performance
8. **Logging** - Add structured logging
9. **Monitoring** - Add health checks and metrics
10. **Documentation** - Add OpenAPI/Swagger documentation

---

**Current Status**: ✅ Basic API endpoints working with mock data
**Next Phase**: 🔄 Database integration with Prisma 