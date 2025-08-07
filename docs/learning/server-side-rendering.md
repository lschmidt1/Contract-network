# 🚀 Server-Side Rendering (SSR) with Next.js 14

## 🎯 Overview
This guide teaches you Server-Side Rendering (SSR) using Next.js 14 App Router. We'll learn the differences between client and server components, and how to build fast, SEO-friendly applications.

## 🔄 **What is Server-Side Rendering?**

### **Traditional React (Client-Side Rendering)**
```javascript
// What happens in create-react-app
// 1. Browser downloads empty HTML
// 2. Downloads JavaScript bundle
// 3. JavaScript runs and renders content
// 4. User sees the page

// Problems:
// - Slow initial load
// - Poor SEO (search engines see empty HTML)
// - Bad performance on slow devices
```

### **Next.js Server-Side Rendering**
```javascript
// What happens in Next.js
// 1. Server renders HTML on the server
// 2. Browser receives complete HTML
// 3. JavaScript "hydrates" the page
// 4. User sees content immediately

// Benefits:
// - Fast initial load
// - Great SEO (search engines see content)
// - Better performance
// - Works without JavaScript
```

## 🏗️ **Next.js 14 App Router Architecture**

### **File-Based Routing**
```
app/
├── page.tsx              # Home page (/)
├── workers/
│   ├── page.tsx          # Workers list (/workers)
│   ├── [id]/
│   │   └── page.tsx      # Individual worker (/workers/123)
│   └── register/
│       └── page.tsx      # Registration form (/workers/register)
├── api/
│   └── workers/
│       └── route.ts      # API endpoint (/api/workers)
└── layout.tsx            # Root layout (applies to all pages)
```

### **Server vs Client Components**

#### **Server Components (Default)**
```typescript
// app/workers/page.tsx
// This is a SERVER COMPONENT by default
import { getWorkers } from '@/lib/api';

// ✅ Can fetch data directly
// ✅ Can access server resources (databases, APIs)
// ✅ No JavaScript sent to browser
// ✅ Better performance
export default async function WorkersPage() {
  // This runs on the SERVER
  const workers = await getWorkers();
  
  return (
    <div>
      <h1>Available Workers</h1>
      {workers.map(worker => (
        <div key={worker.id}>
          <h2>{worker.firstName} {worker.lastName}</h2>
          <p>{worker.services.join(', ')}</p>
        </div>
      ))}
    </div>
  );
}
```

#### **Client Components (When needed)**
```typescript
// app/components/WorkerSearch.tsx
'use client'; // This makes it a CLIENT COMPONENT

import { useState } from 'react';

// ❌ Cannot fetch data directly
// ✅ Can use React hooks (useState, useEffect)
// ✅ Can handle user interactions
// ✅ JavaScript sent to browser
export default function WorkerSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  
  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search workers..."
      />
    </div>
  );
}
```

## 🎯 **When to Use Server vs Client Components**

### **Use Server Components When:**
- ✅ Fetching data
- ✅ Accessing backend resources
- ✅ SEO is important
- ✅ No user interactions needed
- ✅ Want better performance

### **Use Client Components When:**
- ✅ Need user interactions (clicks, forms)
- ✅ Need React hooks (useState, useEffect)
- ✅ Need browser APIs (localStorage, window)
- ✅ Need event listeners

## 🚀 **Setting Up Next.js 14 with SSR**

### **Installation**
```bash
# Create new Next.js project with App Router
npx create-next-app@latest frontend --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

# Or add to existing project
npm install next@latest react@latest react-dom@latest
npm install --save-dev @types/react @types/react-dom
```

### **Project Structure**
```
frontend/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   ├── workers/
│   │   ├── page.tsx            # Workers list (SSR)
│   │   ├── [id]/
│   │   │   └── page.tsx        # Worker detail (SSR)
│   │   └── register/
│   │       └── page.tsx        # Registration form (CSR)
│   └── api/
│       └── workers/
│           └── route.ts        # API routes
├── components/
│   ├── ui/                     # Reusable UI components
│   └── features/               # Feature-specific components
├── lib/
│   ├── api.ts                  # API utilities
│   └── utils.ts                # Utility functions
└── types/
    └── worker.ts               # TypeScript types
```

## 🎯 **Building Our Worker Platform with SSR**

### **1. Root Layout (Server Component)**
```typescript
// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Contract Network - Argentina',
  description: 'Find reliable workers for your home projects',
};

// This is a SERVER COMPONENT
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <header className="bg-blue-600 text-white p-4">
          <nav className="max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold">Contract Network</h1>
          </nav>
        </header>
        <main className="max-w-6xl mx-auto p-4">
          {children}
        </main>
      </body>
    </html>
  );
}
```

### **2. Home Page (Server Component)**
```typescript
// app/page.tsx
import Link from 'next/link';

// This is a SERVER COMPONENT
export default function HomePage() {
  return (
    <div className="text-center py-12">
      <h1 className="text-4xl font-bold mb-6">
        Encuentra Trabajadores Confiables
      </h1>
      <p className="text-xl mb-8">
        Conectamos propietarios con trabajadores calificados en Argentina
      </p>
      
      <div className="space-x-4">
        <Link 
          href="/workers" 
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Buscar Trabajadores
        </Link>
        <Link 
          href="/workers/register" 
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Registrarse como Trabajador
        </Link>
      </div>
    </div>
  );
}
```

### **3. Workers List Page (Server Component with Data Fetching)**
```typescript
// app/workers/page.tsx
import { getWorkers } from '@/lib/api';
import WorkerCard from '@/components/WorkerCard';
import WorkerSearch from '@/components/WorkerSearch';

// This is a SERVER COMPONENT
export default async function WorkersPage() {
  // This runs on the SERVER before the page is sent to the browser
  const workers = await getWorkers();
  
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Trabajadores Disponibles</h1>
      
      {/* Client Component for search */}
      <WorkerSearch />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {workers.map(worker => (
          <WorkerCard key={worker.id} worker={worker} />
        ))}
      </div>
    </div>
  );
}
```

### **4. API Utilities (Server-Side)**
```typescript
// lib/api.ts
import { Worker } from '@/types/worker';

// This runs on the SERVER
export async function getWorkers(): Promise<Worker[]> {
  try {
    const response = await fetch('http://localhost:3001/api/workers', {
      // Important: Next.js caches this by default
      cache: 'no-store', // Don't cache, always fresh data
      // Or use: cache: 'force-cache' for static data
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch workers');
    }
    
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching workers:', error);
    return [];
  }
}

export async function getWorkerById(id: string): Promise<Worker | null> {
  try {
    const response = await fetch(`http://localhost:3001/api/workers/${id}`, {
      cache: 'no-store',
    });
    
    if (!response.ok) {
      return null;
    }
    
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching worker:', error);
    return null;
  }
}
```

### **5. Worker Card Component (Server Component)**
```typescript
// components/WorkerCard.tsx
import Link from 'next/link';
import { Worker } from '@/types/worker';

interface WorkerCardProps {
  worker: Worker;
}

// This is a SERVER COMPONENT
export default function WorkerCard({ worker }: WorkerCardProps) {
  return (
    <div className="border rounded-lg p-6 hover:shadow-lg transition-shadow">
      <h3 className="text-xl font-semibold mb-2">
        {worker.firstName} {worker.lastName}
      </h3>
      
      <p className="text-gray-600 mb-2">{worker.businessName}</p>
      
      <div className="mb-4">
        <span className="text-sm text-gray-500">Servicios:</span>
        <div className="flex flex-wrap gap-1 mt-1">
          {worker.services.map(service => (
            <span 
              key={service}
              className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded"
            >
              {service}
            </span>
          ))}
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <span className="text-lg font-semibold text-green-600">
          ${worker.hourlyRate}/hora
        </span>
        
        <Link 
          href={`/workers/${worker.id}`}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Ver Perfil
        </Link>
      </div>
    </div>
  );
}
```

### **6. Worker Search Component (Client Component)**
```typescript
// components/WorkerSearch.tsx
'use client'; // This makes it a CLIENT COMPONENT

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function WorkerSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/workers?search=${encodeURIComponent(searchTerm)}`);
    }
  };
  
  return (
    <form onSubmit={handleSearch} className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar por servicio, ciudad..."
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Buscar
        </button>
      </div>
    </form>
  );
}
```

### **7. Worker Detail Page (Server Component)**
```typescript
// app/workers/[id]/page.tsx
import { getWorkerById } from '@/lib/api';
import { notFound } from 'next/navigation';

interface WorkerDetailPageProps {
  params: {
    id: string;
  };
}

// This is a SERVER COMPONENT
export default async function WorkerDetailPage({ params }: WorkerDetailPageProps) {
  const worker = await getWorkerById(params.id);
  
  if (!worker) {
    notFound(); // Shows 404 page
  }
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">
              {worker.firstName} {worker.lastName}
            </h1>
            <p className="text-xl text-gray-600">{worker.businessName}</p>
          </div>
          
          <div className="text-right">
            <p className="text-2xl font-bold text-green-600">
              ${worker.hourlyRate}/hora
            </p>
            <p className="text-sm text-gray-500">Tarifa por hora</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-4">Información de Contacto</h2>
            <div className="space-y-2">
              <p><strong>Email:</strong> {worker.email}</p>
              <p><strong>Teléfono:</strong> {worker.phone}</p>
              <p><strong>DNI:</strong> {worker.dni}</p>
            </div>
            
            <h3 className="text-lg font-semibold mt-6 mb-3">Servicios</h3>
            <div className="flex flex-wrap gap-2">
              {worker.services.map(service => (
                <span 
                  key={service}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
          
          <div>
            <h2 className="text-xl font-semibold mb-4">Ubicación</h2>
            <div className="space-y-2">
              <p>{worker.address}</p>
              <p>{worker.city}, {worker.province}</p>
              <p>CP: {worker.postalCode}</p>
            </div>
            
            <h3 className="text-lg font-semibold mt-6 mb-3">Descripción</h3>
            <p className="text-gray-700">{worker.description}</p>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t">
          <button className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700">
            Contactar Trabajador
          </button>
        </div>
      </div>
    </div>
  );
}
```

### **8. Registration Form (Client Component)**
```typescript
// app/workers/register/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dni: '',
    businessName: '',
    description: '',
    address: '',
    city: '',
    province: '',
    postalCode: '',
    services: [] as string[],
    hourlyRate: '',
  });
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/workers/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        router.push('/workers/register/success');
      } else {
        console.error('Registration failed');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };
  
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Registrarse como Trabajador</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Nombre</label>
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) => setFormData({...formData, firstName: e.target.value})}
              className="w-full px-3 py-2 border rounded-lg"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Apellido</label>
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) => setFormData({...formData, lastName: e.target.value})}
              className="w-full px-3 py-2 border rounded-lg"
              required
            />
          </div>
        </div>
        
        {/* More form fields... */}
        
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
        >
          Registrarse
        </button>
      </form>
    </div>
  );
}
```

## 🎯 **Key SSR Concepts**

### **1. Data Fetching Patterns**

#### **Server Components (Recommended)**
```typescript
// ✅ Good - Data fetched on server
export default async function WorkersPage() {
  const workers = await getWorkers(); // Runs on server
  
  return (
    <div>
      {workers.map(worker => (
        <WorkerCard key={worker.id} worker={worker} />
      ))}
    </div>
  );
}
```

#### **Client Components (When needed)**
```typescript
// ❌ Avoid for initial data - slower
'use client';

export default function WorkersPage() {
  const [workers, setWorkers] = useState([]);
  
  useEffect(() => {
    // This runs in browser - slower
    fetch('/api/workers').then(res => res.json()).then(setWorkers);
  }, []);
  
  return (
    <div>
      {workers.map(worker => (
        <WorkerCard key={worker.id} worker={worker} />
      ))}
    </div>
  );
}
```

### **2. Caching Strategies**

```typescript
// lib/api.ts

// No caching - always fresh data
export async function getWorkers() {
  const response = await fetch('http://localhost:3001/api/workers', {
    cache: 'no-store',
  });
  return response.json();
}

// Force cache - static data
export async function getServiceCategories() {
  const response = await fetch('http://localhost:3001/api/workers/services', {
    cache: 'force-cache',
  });
  return response.json();
}

// Revalidate every 60 seconds
export async function getWorkersWithRevalidation() {
  const response = await fetch('http://localhost:3001/api/workers', {
    next: { revalidate: 60 },
  });
  return response.json();
}
```

### **3. Error Handling**

```typescript
// app/workers/page.tsx
import { getWorkers } from '@/lib/api';
import { Suspense } from 'react';

export default async function WorkersPage() {
  try {
    const workers = await getWorkers();
    
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <WorkersList workers={workers} />
      </Suspense>
    );
  } catch (error) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-red-600">Error</h2>
        <p className="text-gray-600">No se pudieron cargar los trabajadores</p>
      </div>
    );
  }
}
```

## 🚀 **Performance Benefits**

### **Before SSR (Client-Side Only)**
```
1. Browser requests page
2. Server sends empty HTML
3. Browser downloads JavaScript (2MB+)
4. JavaScript runs and fetches data
5. Content renders
Total: 3-5 seconds
```

### **After SSR (Server-Side Rendering)**
```
1. Browser requests page
2. Server fetches data and renders HTML
3. Server sends complete HTML
4. Content visible immediately
5. JavaScript hydrates (optional)
Total: 0.5-1 second
```

## 🎯 **SEO Benefits**

### **Client-Side Only (Bad for SEO)**
```html
<!-- What search engines see -->
<html>
  <head>
    <title>Worker Platform</title>
  </head>
  <body>
    <div id="root"></div>
    <!-- Empty content! -->
  </body>
</html>
```

### **Server-Side Rendering (Great for SEO)**
```html
<!-- What search engines see -->
<html>
  <head>
    <title>Worker Platform</title>
    <meta name="description" content="Find reliable workers">
  </head>
  <body>
    <div>
      <h1>Available Workers</h1>
      <div>
        <h2>Juan Pérez</h2>
        <p>Electrician in Buenos Aires</p>
        <!-- Real content! -->
      </div>
    </div>
  </body>
</html>
```

## 🎯 **Best Practices**

### **1. Use Server Components by Default**
```typescript
// ✅ Good - Server component
export default function WorkersPage() {
  const workers = await getWorkers();
  return <div>{/* render workers */}</div>;
}

// ❌ Only use client components when needed
'use client';
export default function SearchForm() {
  const [search, setSearch] = useState('');
  return <input value={search} onChange={e => setSearch(e.target.value)} />;
}
```

### **2. Keep Client Components Small**
```typescript
// ✅ Good - Small client component
'use client';
export default function SearchInput({ onSearch }: { onSearch: (term: string) => void }) {
  const [value, setValue] = useState('');
  return <input value={value} onChange={e => setValue(e.target.value)} />;
}

// ✅ Good - Server component with small client component
export default function WorkersPage() {
  const workers = await getWorkers();
  
  return (
    <div>
      <SearchInput onSearch={handleSearch} />
      {workers.map(worker => <WorkerCard worker={worker} />)}
    </div>
  );
}
```

### **3. Use Proper Caching**
```typescript
// ✅ Good - Cache static data
export async function getServiceCategories() {
  const response = await fetch('/api/services', {
    cache: 'force-cache', // Cache forever
  });
  return response.json();
}

// ✅ Good - No cache for dynamic data
export async function getWorkers() {
  const response = await fetch('/api/workers', {
    cache: 'no-store', // Always fresh
  });
  return response.json();
}
```

## 🚀 **Next Steps**

Now that you understand SSR:

1. **Practice**: Build the worker platform with SSR
2. **Infrastructure**: Set up Docker and CI/CD
3. **Advanced**: Learn about streaming, suspense, and parallel data fetching

**Ready to continue?** Let me know when you want to move on to Infrastructure and DevOps! 🎯 