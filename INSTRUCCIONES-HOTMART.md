# 🔧 INSTRUCCIONES ESPECÍFICAS PARA HOTMART

## 📋 CONFIGURACIÓN PASO A PASO EN HOTMART

### **PASO 1: Acceder a la Configuración del Píxel**

1. **Inicia sesión en tu cuenta de Hotmart**
2. **Ve a "Mi Cuenta" > "Configuración"**
3. **Busca la sección "Integraciones" o "Tracking"**
4. **Selecciona "Facebook Pixel" o "Meta Pixel"**

### **PASO 2: Configurar el Píxel de Facebook**

#### **Información Requerida:**
- **Pixel ID**: `1261076518820563`
- **Nombre del Píxel**: "El Método Prohibido - Landing Page"
- **Dominio**: `mi-libro.com` (tu dominio actual)

#### **Configuración:**
```
✅ Activar seguimiento de conversiones
✅ Activar seguimiento de páginas
✅ Activar seguimiento de eventos personalizados
✅ Configurar dominio de verificación
```

### **PASO 3: Configurar Eventos de Conversión**

#### **Evento Principal: Purchase**
```javascript
Evento: Purchase
Valor: 6.99
Moneda: USD
ID del Producto: metodo_prohibido
Nombre del Producto: El Método Prohibido
```

#### **Evento Secundario: InitiateCheckout**
```javascript
Evento: InitiateCheckout
Valor: 6.99
Moneda: USD
ID del Producto: metodo_prohibido
```

### **PASO 4: Configurar Parámetros de Tracking**

En la configuración de tu producto en Hotmart, añade estos parámetros:

#### **URLs de Compra Optimizadas:**
```
URL Base: https://pay.hotmart.com/B101666748U?bid=1756610296098

Parámetros Adicionales:
- utm_source=facebook
- utm_medium=cpc
- utm_campaign=metodo_prohibido
- utm_content=[CTA_ID]
- fbclid=[CLICK_ID]
- session_id=[SESSION_ID]
```

#### **Ejemplo de URL Completa:**
```
https://pay.hotmart.com/B101666748U?bid=1756610296098&utm_source=facebook&utm_medium=cpc&utm_campaign=metodo_prohibido&utm_content=hero_cta&fbclid=hero_primary&session_id=session_1234567890_abc123
```

---

## 🔍 VERIFICACIÓN EN HOTMART

### **PASO 1: Verificar que el Píxel Esté Activo**

1. **Ve a "Reportes" > "Conversiones"**
2. **Selecciona el período de los últimos 7 días**
3. **Verifica que aparezcan eventos de Facebook**

### **PASO 2: Verificar Parámetros de Tracking**

1. **Ve a "Configuración" > "Tracking"**
2. **Verifica que los parámetros UTM estén configurados**
3. **Comprueba que el Pixel ID sea correcto**

### **PASO 3: Test de Conversión**

1. **Haz una compra de prueba desde tu landing page**
2. **Verifica que el evento Purchase aparezca en Facebook**
3. **Comprueba que los datos de tracking se capturen correctamente**

---

## 📊 CONFIGURACIÓN DE REPORTES

### **Reportes Recomendados en Hotmart:**

#### **1. Reporte de Conversiones por Fuente**
- **Filtro**: utm_source = facebook
- **Métricas**: Conversiones, Ingresos, ROI
- **Período**: Últimos 30 días

#### **2. Reporte de Conversiones por Campaña**
- **Filtro**: utm_campaign = metodo_prohibido
- **Métricas**: Conversiones, Ingresos, Costo por Conversión
- **Período**: Últimos 7 días

#### **3. Reporte de Conversiones por CTA**
- **Filtro**: utm_content = [hero_cta, featured_cta, quiz_cta]
- **Métricas**: Conversiones, Tasa de Conversión
- **Período**: Últimos 14 días

---

## 🚨 SOLUCIÓN DE PROBLEMAS COMUNES

### **Problema: El píxel no aparece en Hotmart**
**Solución**:
1. Verifica que tengas permisos de administrador en Hotmart
2. Contacta al soporte de Hotmart para activar la integración
3. Asegúrate de que tu cuenta esté verificada

### **Problema: Los eventos no se envían a Facebook**
**Solución**:
1. Verifica que el Pixel ID sea correcto
2. Comprueba que el dominio esté verificado en Facebook
3. Asegúrate de que los eventos estén activados en Hotmart

### **Problema: Los parámetros de tracking no funcionan**
**Solución**:
1. Verifica que las URLs tengan los parámetros correctos
2. Comprueba que no haya caracteres especiales
3. Asegúrate de que los parámetros estén codificados correctamente

---

## 📞 CONTACTO CON SOPORTE DE HOTMART

### **Para Problemas Técnicos:**
- **Email**: suporte@hotmart.com
- **Chat**: Disponible en el panel de Hotmart
- **Teléfono**: +55 11 3003-3030

### **Para Problemas de Integración:**
- **Email**: integracoes@hotmart.com
- **Documentación**: https://developers.hotmart.com

### **Información que Necesitarás:**
- Tu ID de producto: B101666748U
- Tu Pixel ID: 1261076518820563
- URLs de ejemplo con problemas
- Capturas de pantalla de los errores

---

## ✅ CHECKLIST DE CONFIGURACIÓN

### **Configuración del Píxel:**
- [ ] Pixel ID configurado: 1261076518820563
- [ ] Dominio verificado en Facebook
- [ ] Eventos de conversión activados
- [ ] Seguimiento de páginas activado

### **Configuración de Tracking:**
- [ ] Parámetros UTM configurados
- [ ] URLs de compra optimizadas
- [ ] Parámetros de sesión activados
- [ ] Tracking de conversiones activado

### **Verificación:**
- [ ] Test de compra realizado
- [ ] Eventos aparecen en Facebook
- [ ] Reportes funcionan correctamente
- [ ] Parámetros se capturan correctamente

---

## 🎯 PRÓXIMOS PASOS

1. **Configura el píxel en Hotmart** siguiendo estos pasos
2. **Realiza un test de compra** para verificar que todo funcione
3. **Monitorea los reportes** durante los primeros 7 días
4. **Optimiza las campañas** basándote en los datos obtenidos
5. **Escala las campañas** que tengan mejor rendimiento

---

*Documento creado específicamente para la configuración en Hotmart*
*Versión: 1.0*
*Fecha: $(date)*
