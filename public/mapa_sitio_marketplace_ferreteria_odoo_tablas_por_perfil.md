# Listado de tablas para el Marketplace de Ferretería

Este listado está diseñado para un **Marketplace Nacional de Ferretería** que funciona como **directorio, catálogo, comparador, plataforma publicitaria, reputación y generador de contactos**. Las ferreterías, proveedores, fabricantes y distribuidores publican productos y servicios; la compra, pago, facturación, garantía y cierre comercial se realizan fuera del marketplace, directamente entre comprador y proveedor.

Odoo se usa aquí únicamente como **referencia de normalización de datos**, no como sistema integrado. En Odoo, los modelos persistentes se representan como tablas según la definición del modelo y los módulos instalados en cada base de datos; por tanto, los nombres listados deben validarse contra la versión Odoo objetivo y los módulos disponibles.

---

# 1. Criterio de diseño

```text
NO EXISTE INTEGRACIÓN ELECTRÓNICA ENTRE ODOO Y EL MARKETPLACE.

El Marketplace de Ferretería tendrá su propia base de datos.

Las tablas nativas de Odoo se usan como referencia conceptual de normalización.

Las tablas propias se crean cuando la lógica del marketplace no está cubierta por Odoo.

No hay sincronización directa con Odoo.

No hay claves foráneas reales hacia una base de datos Odoo externa.

No se procesa venta, pago ni inventario oficial dentro del marketplace.
```

## Prefijo recomendado para tablas propias

```text
mkf_
```

Significado:

```text
mkf = Marketplace Ferretería
```

Ejemplos:

```text
mkf_product_master
mkf_hardware_store
mkf_quote_request
mkf_product_review
mkf_directory_listing
mkf_fur_product
```

---

# 2. Tablas nativas Odoo referenciales

Estas tablas sirven como **base normalizada referencial** para diseñar la base de datos propia del marketplace.

---

## 2.1. Usuarios, contactos, empresas y seguridad

| Área funcional | Tablas Odoo nativas referenciales | Uso referencial en el marketplace |
|---|---|---|
| Usuarios | `res_users` | Usuarios compradores, ferreterías, proveedores, contratistas, administradores y soporte. |
| Contactos | `res_partner` | Personas, empresas, clientes, contactos comerciales y proveedores. |
| Empresas | `res_company` | Empresas registradas, ferreterías, distribuidores, fabricantes. |
| Países | `res_country` | País de operación. |
| Estados / provincias | `res_country_state` | Estado, provincia o región. |
| Idiomas | `res_lang` | Idioma de usuario y contenido. |
| Monedas | `res_currency` | Moneda para precios referenciales y planes. |
| Tasas | `res_currency_rate` | Conversión referencial de monedas. |
| Roles | `res_groups` | Roles de usuario. |
| Relación usuario-grupo | `res_groups_users_rel` | Asignación de usuarios a grupos. |
| Accesos | `ir_model_access` | Permisos por modelo. |
| Reglas de acceso | `ir_rule` | Reglas por registro. |
| Modelos | `ir_model` | Catálogo técnico de modelos. |
| Campos | `ir_model_fields` | Campos técnicos documentados. |
| Parámetros | `ir_config_parameter` | Configuración general. |
| Secuencias | `ir_sequence` | Códigos de productos, cotizaciones, solicitudes y tickets. |
| Auditoría de mensajes | `mail_message` | Historial de comunicaciones. |
| Actividades | `mail_activity` | Recordatorios y tareas. |
| Seguidores | `mail_followers` | Usuarios que siguen un registro. |
| Historial de cambios | `mail_tracking_value` | Tracking de modificaciones. |

---

## 2.2. Website, portal, navegación y contenido público

| Área funcional | Tablas Odoo nativas referenciales | Uso referencial |
|---|---|---|
| Sitio web | `website` | Configuración del portal público. |
| Páginas web | `website_page` | Home, categorías, productos, marcas, recursos, páginas legales. |
| Menús web | `website_menu` | Menú superior, footer, navegación secundaria. |
| Visitantes | `website_visitor` | Visitantes del sitio. |
| Tracking web | `website_track` | Métricas de navegación. |
| Redirecciones | `website_rewrite` | URLs antiguas, SEO y redirecciones. |
| Formularios web | `website_form` | Contactos, cotizaciones, registro de empresas. |
| Blog | `blog_blog` | Blog y recursos. |
| Artículos | `blog_post` | Guías, tutoriales, comparativas y noticias. |
| Etiquetas de blog | `blog_tag` | Clasificación de contenido. |
| Relación post-tag | `blog_post_tag_rel` | Asociación de artículos con etiquetas. |
| Adjuntos | `ir_attachment` | Imágenes, PDFs, fichas técnicas, manuales. |

---

## 2.3. Catálogo de productos y PIM referencial

| Área funcional | Tablas Odoo nativas referenciales | Uso referencial |
|---|---|---|
| Producto maestro | `product_template` | Ficha maestra del producto publicado. |
| Variante de producto | `product_product` | Presentaciones, modelos, medidas o variantes. |
| Categoría interna | `product_category` | Categoría técnica o administrativa. |
| Categoría pública | `product_public_category` | Categoría visible en el marketplace. |
| Relación categoría pública-producto | `product_public_category_product_template_rel` | Asociación entre producto y categoría pública. |
| Atributos | `product_attribute` | Marca, material, color, voltaje, medida, potencia. |
| Valores de atributos | `product_attribute_value` | Valores específicos de cada atributo. |
| Líneas de atributos | `product_template_attribute_line` | Atributos aplicados a un producto. |
| Valores por plantilla | `product_template_attribute_value` | Configuración por producto. |
| Unidades de medida | `uom_uom` | Unidad, caja, galón, metro, kilogramo, pieza. |
| Categorías de unidades | `uom_category` | Agrupación de unidades. |
| Imágenes de producto | `product_image` | Galería de imágenes. |
| Empaques | `product_packaging` | Presentación comercial. |
| Proveedor del producto | `product_supplierinfo` | Empresa o proveedor que comercializa el producto. |
| Listas de precios | `product_pricelist` | Precios referenciales. |
| Reglas de precio | `product_pricelist_item` | Condiciones de precio, vigencia o descuentos. |

---

## 2.4. Inventario referencial

En este marketplace el inventario es **informativo**, porque la plataforma no administra stock real de terceros.

| Área funcional | Tablas Odoo nativas referenciales | Uso referencial |
|---|---|---|
| Almacenes | `stock_warehouse` | Sucursales o puntos de disponibilidad informativa. |
| Ubicaciones | `stock_location` | Ubicación interna o geográfica. |
| Existencias | `stock_quant` | Cantidad referencial disponible. |
| Movimientos | `stock_move` | Movimiento referencial o histórico. |
| Transferencias | `stock_picking` | Despachos, entregas o retiros referenciales. |
| Tipos de operación | `stock_picking_type` | Entrada, salida, transferencia. |
| Lotes / seriales | `stock_lot` | Seriales o lotes de productos. |
| Rutas | `stock_route` | Reglas logísticas referenciales. |

---

## 2.5. CRM, contactos y oportunidades comerciales

| Área funcional | Tablas Odoo nativas referenciales | Uso referencial |
|---|---|---|
| Leads | `crm_lead` | Solicitudes de contacto y oportunidades. |
| Etapas CRM | `crm_stage` | Nuevo, contactado, respondido, cerrado. |
| Equipos comerciales | `crm_team` | Atención comercial o soporte empresarial. |
| Etiquetas CRM | `crm_tag` | Urgente, B2B, contratista, mayorista, ciudad. |
| Relación lead-tag | `crm_tag_rel` | Clasificación de oportunidades. |
| Mensajes | `mail_message` | Historial de comunicaciones. |
| Actividades | `mail_activity` | Seguimiento de solicitudes. |

---

## 2.6. Cotizaciones y solicitudes comerciales

| Área funcional | Tablas Odoo nativas referenciales | Uso referencial |
|---|---|---|
| Orden de venta | `sale_order` | Cotización referencial. |
| Líneas de cotización | `sale_order_line` | Productos solicitados en una cotización. |
| Plantillas de cotización | `sale_order_template` | Plantillas para listas de materiales. |
| Líneas de plantilla | `sale_order_template_line` | Productos recurrentes por plantilla. |
| Productos opcionales | `sale_order_option` | Accesorios o complementos. |
| Condiciones de pago | `account_payment_term` | Condiciones comerciales referenciales. |

---

## 2.7. Compras y proveedores

| Área funcional | Tablas Odoo nativas referenciales | Uso referencial |
|---|---|---|
| Órdenes de compra | `purchase_order` | Relación conceptual con proveedores. |
| Líneas de compra | `purchase_order_line` | Productos asociados a proveedor. |
| Proveedores | `res_partner` | Empresas proveedoras. |
| Condiciones proveedor-producto | `product_supplierinfo` | Asociación producto-proveedor. |

---

## 2.8. Documentos, fichas técnicas y archivos

| Área funcional | Tablas Odoo nativas referenciales | Uso referencial |
|---|---|---|
| Adjuntos | `ir_attachment` | Imágenes, PDFs, fichas técnicas, catálogos. |
| Documentos | `documents_document` | Documentos organizados. |
| Carpetas | `documents_folder` | Carpetas por empresa, producto o módulo. |
| Etiquetas | `documents_tag` | Legal, técnico, comercial, certificado. |
| Knowledge | `knowledge_article` | Manuales internos y documentación funcional. |

---

## 2.9. Reseñas, reputación y encuestas

| Área funcional | Tablas Odoo nativas referenciales | Uso referencial |
|---|---|---|
| Calificaciones | `rating_rating` | Reseñas de productos, ferreterías y contratistas. |
| Encuestas | `survey_survey` | NPS, CSAT y satisfacción. |
| Preguntas | `survey_question` | Preguntas de evaluación. |
| Respuestas | `survey_user_input` | Respuestas de usuarios. |
| Líneas de respuesta | `survey_user_input_line` | Detalle de respuestas. |

---

## 2.10. Marketing, promociones y publicidad

| Área funcional | Tablas Odoo nativas referenciales | Uso referencial |
|---|---|---|
| Campañas UTM | `utm_campaign` | Campañas de adquisición. |
| Fuentes UTM | `utm_source` | Google, redes, email, referidos. |
| Medios UTM | `utm_medium` | CPC, orgánico, email, display. |
| Mailing | `mailing_mailing` | Newsletter y campañas. |
| Contactos mailing | `mailing_contact` | Suscriptores. |
| Listas mailing | `mailing_list` | Segmentos. |
| Trazas mailing | `mailing_trace` | Aperturas, clics, rebotes. |
| Link tracker | `link_tracker` | Enlaces medidos. |
| Click tracker | `link_tracker_click` | Clics sobre enlaces. |
| SMS | `sms_sms` | Alertas SMS. |

---

## 2.11. Planes de suscripción y facturación del marketplace

El marketplace no procesa pagos de compras de productos, pero sí puede administrar **planes de suscripción de ferreterías, proveedores y contratistas**.

| Área funcional | Tablas Odoo nativas referenciales | Uso referencial |
|---|---|---|
| Facturas | `account_move` | Facturación de planes. |
| Líneas contables | `account_move_line` | Detalle de facturas. |
| Pagos | `account_payment` | Pagos de suscripción. |
| Diarios | `account_journal` | Diario contable. |
| Impuestos | `account_tax` | IVA u otros impuestos. |
| Cuentas | `account_account` | Cuentas contables. |
| Proveedores de pago | `payment_provider` | Pasarelas referenciales. |
| Transacciones | `payment_transaction` | Transacciones de planes. |
| Suscripciones | `sale_subscription` | Planes recurrentes, según módulo instalado. |

---

## 2.12. Soporte y helpdesk

| Área funcional | Tablas Odoo nativas referenciales | Uso referencial |
|---|---|---|
| Tickets | `helpdesk_ticket` | Solicitudes de ayuda. |
| Equipos de soporte | `helpdesk_team` | Soporte cliente, soporte ferretería, soporte técnico. |
| Etapas | `helpdesk_stage` | Nuevo, en proceso, resuelto, cerrado. |
| Tipos de ticket | `helpdesk_ticket_type` | Consulta, reclamo, reporte, incidencia. |
| Etiquetas | `helpdesk_tag` | Producto, empresa, reseña, seguridad, cuenta. |

---

## 2.13. Proyectos y contratistas

| Área funcional | Tablas Odoo nativas referenciales | Uso referencial |
|---|---|---|
| Proyecto | `project_project` | Proyecto del cliente o caso de contratista. |
| Tareas | `project_task` | Actividades internas o flujo de proyecto. |
| Etapas | `project_task_type` | Estado de tarea. |
| Hitos | `project_milestone` | Fases del proyecto. |
| Etiquetas | `project_tags` | Tipo de obra, especialidad, prioridad. |
| Actualizaciones | `project_update` | Avances o reportes. |
| Calendario | `calendar_event` | Reuniones o visitas. |
| Asistentes | `calendar_attendee` | Cliente, proveedor, contratista. |
| Recordatorios | `calendar_alarm` | Alertas y agenda. |

---

## 2.14. Auditoría, configuración y base técnica

| Área funcional | Tablas Odoo nativas referenciales | Uso referencial |
|---|---|---|
| Módulos instalados | `ir_module_module` | Control de módulos referenciales. |
| Menús internos | `ir_ui_menu` | Navegación del backoffice. |
| Acciones | `ir_actions_act_window` | Acciones de interfaz. |
| Vistas | `ir_ui_view` | Referencia de vistas y formularios. |
| Cron / tareas | `ir_cron` | Procesos automáticos. |
| Logs | `ir_logging` | Registros técnicos. |
| Datos externos | `ir_model_data` | Identificadores técnicos. |
| Parámetros | `ir_config_parameter` | Configuración global. |

---

# 3. Tablas propias del Marketplace de Ferretería

Estas tablas se crean porque la lógica de negocio del marketplace no está cubierta completamente por las tablas nativas de Odoo.

---

## 3.1. Usuarios, identidad y cuentas

| Tabla propia | Propósito |
|---|---|
| `mkf_user` | Usuario principal del marketplace. |
| `mkf_user_profile` | Perfil extendido del usuario. |
| `mkf_user_type` | Consumidor, ferretería, proveedor, contratista, administrador, soporte. |
| `mkf_role` | Roles internos. |
| `mkf_permission` | Permisos granulares. |
| `mkf_role_permission` | Relación rol-permiso. |
| `mkf_user_role` | Relación usuario-rol. |
| `mkf_user_session` | Sesiones activas. |
| `mkf_login_attempt` | Intentos de inicio de sesión. |
| `mkf_user_2fa` | Autenticación de doble factor. |
| `mkf_user_device` | Dispositivos autorizados. |
| `mkf_password_reset_token` | Recuperación de contraseña. |
| `mkf_user_preference` | Idioma, ubicación, moneda, notificaciones. |
| `mkf_user_privacy_consent` | Aceptación de privacidad y términos. |
| `mkf_user_activity_log` | Actividad del usuario. |

---

## 3.2. FUR – Productos

| Tabla propia | Propósito |
|---|---|
| `mkf_fur_product` | Ficha única de registro del producto. |
| `mkf_product_master` | Producto maestro del marketplace. |
| `mkf_product_code` | SKU, FUR ID, código externo, código de barras. |
| `mkf_product_translation` | Nombre y descripción por idioma. |
| `mkf_product_general_info` | Datos generales del producto. |
| `mkf_product_classification` | Categoría, subcategoría, familia, línea. |
| `mkf_product_category` | Categorías propias del marketplace. |
| `mkf_product_subcategory` | Subcategorías. |
| `mkf_product_family` | Familias de productos. |
| `mkf_product_line` | Líneas comerciales. |
| `mkf_product_tag` | Etiquetas del producto. |
| `mkf_product_tag_rel` | Relación producto-etiqueta. |
| `mkf_product_commercial_info` | Unidad de venta, empaque, garantía, país de origen. |
| `mkf_product_technical_info` | Especificaciones técnicas. |
| `mkf_product_attribute` | Atributos normalizados. |
| `mkf_product_attribute_value` | Valores de atributos. |
| `mkf_product_attribute_rel` | Relación producto-atributo. |
| `mkf_product_material` | Materiales. |
| `mkf_product_dimension` | Alto, ancho, largo, diámetro. |
| `mkf_product_power_spec` | Potencia, voltaje, amperaje, capacidad. |
| `mkf_product_compatibility` | Compatibilidades. |
| `mkf_product_certification` | Normas y certificaciones. |
| `mkf_product_media` | Imágenes, videos, modelos 3D. |
| `mkf_product_document` | Fichas técnicas, manuales, PDFs. |
| `mkf_product_seo` | URL, meta title, meta description, keywords. |
| `mkf_product_schema_markup` | Datos estructurados. |
| `mkf_product_marketplace_relation` | Relación con proveedores, sustitutos y accesorios. |
| `mkf_product_related` | Productos relacionados. |
| `mkf_product_substitute` | Productos sustitutos. |
| `mkf_product_accessory` | Accesorios. |
| `mkf_product_complement` | Complementos. |
| `mkf_product_publication` | Estado de publicación. |
| `mkf_product_approval_flow` | Flujo de aprobación. |
| `mkf_product_change_log` | Historial de cambios. |
| `mkf_product_quality_score` | Calidad y completitud de ficha. |

---

## 3.3. Catálogo de productos de ferreterías y proveedores

| Tabla propia | Propósito |
|---|---|
| `mkf_company_product` | Producto publicado por una ferretería o proveedor. |
| `mkf_company_product_price` | Precio referencial informado. |
| `mkf_company_product_availability` | Disponibilidad informativa. |
| `mkf_company_product_stock_note` | Nota de stock o condición. |
| `mkf_company_product_external_link` | Enlace externo del producto. |
| `mkf_company_product_status` | Publicado, borrador, suspendido, agotado. |
| `mkf_company_product_media` | Fotos propias de la empresa. |
| `mkf_company_product_document` | Documentos asociados. |
| `mkf_company_product_promotion_rel` | Relación producto-promoción. |
| `mkf_company_product_view` | Visualizaciones. |
| `mkf_company_product_click` | Clics en contacto, web, teléfono o WhatsApp. |

---

## 3.4. Ferreterías, proveedores, fabricantes y distribuidores

| Tabla propia | Propósito |
|---|---|
| `mkf_company` | Empresa registrada. |
| `mkf_company_type` | Ferretería, proveedor, distribuidor, fabricante, mayorista. |
| `mkf_hardware_store_profile` | Perfil público de la ferretería. |
| `mkf_supplier_profile` | Perfil de proveedor. |
| `mkf_manufacturer_profile` | Perfil de fabricante. |
| `mkf_distributor_profile` | Perfil de distribuidor. |
| `mkf_company_contact` | Teléfono, correo, WhatsApp, redes. |
| `mkf_company_location` | Ubicaciones y sucursales. |
| `mkf_company_branch` | Sucursales. |
| `mkf_company_schedule` | Horarios de atención. |
| `mkf_company_coverage` | Cobertura geográfica. |
| `mkf_company_delivery_option` | Entrega a domicilio, retiro en tienda, despacho externo. |
| `mkf_company_category_rel` | Categorías atendidas. |
| `mkf_company_brand_rel` | Marcas comercializadas. |
| `mkf_company_service_rel` | Servicios ofrecidos. |
| `mkf_company_gallery` | Galería de imágenes. |
| `mkf_company_certification` | Certificaciones. |
| `mkf_company_verification` | Estado de verificación. |
| `mkf_company_badge` | Verificada, destacada, premium. |
| `mkf_company_external_channel` | Página web, WhatsApp, marketplace externo. |
| `mkf_company_status_history` | Historial de estados. |

---

## 3.5. Marcas

| Tabla propia | Propósito |
|---|---|
| `mkf_brand` | Marca registrada. |
| `mkf_brand_profile` | Perfil público de marca. |
| `mkf_brand_identity` | Logo, colores, eslogan, manual. |
| `mkf_brand_owner` | Fabricante o propietario. |
| `mkf_brand_distributor_rel` | Distribuidores autorizados. |
| `mkf_brand_company_rel` | Ferreterías que comercializan la marca. |
| `mkf_brand_product_rel` | Productos asociados. |
| `mkf_brand_category_rel` | Categorías donde participa. |
| `mkf_brand_certification` | Certificaciones. |
| `mkf_brand_document` | Documentación técnica o legal. |
| `mkf_brand_seo` | SEO de marca. |
| `mkf_brand_publication` | Estado de publicación. |
| `mkf_brand_change_log` | Historial de cambios. |

---

## 3.6. Directorio de empresas

| Tabla propia | Propósito |
|---|---|
| `mkf_directory_listing` | Ficha listada en el directorio. |
| `mkf_directory_listing_category_rel` | Relación con categorías. |
| `mkf_directory_listing_brand_rel` | Relación con marcas. |
| `mkf_directory_listing_location_rel` | Relación con ciudades y zonas. |
| `mkf_directory_view` | Visualizaciones. |
| `mkf_directory_click` | Clics en contacto, perfil o cotización. |
| `mkf_directory_compare` | Comparador de empresas. |
| `mkf_directory_compare_item` | Elementos comparados. |
| `mkf_directory_featured_slot` | Posicionamiento destacado. |
| `mkf_directory_sponsored_slot` | Posicionamiento patrocinado. |

---

## 3.7. Contratistas y profesionales asociados

| Tabla propia | Propósito |
|---|---|
| `mkf_contractor_profile` | Perfil profesional. |
| `mkf_contractor_specialty` | Especialidades. |
| `mkf_contractor_specialty_rel` | Relación contratista-especialidad. |
| `mkf_contractor_coverage` | Área de cobertura. |
| `mkf_contractor_service` | Servicios ofrecidos. |
| `mkf_contractor_portfolio` | Portafolio. |
| `mkf_contractor_project` | Proyectos realizados. |
| `mkf_contractor_media` | Fotos y videos. |
| `mkf_contractor_document` | Certificaciones, licencias, documentos. |
| `mkf_contractor_company_rel` | Ferreterías asociadas. |
| `mkf_contractor_product_recommendation` | Productos recomendados. |
| `mkf_contractor_availability` | Disponibilidad informativa. |
| `mkf_contractor_reputation` | Reputación consolidada. |

---

## 3.8. Cotizaciones y contactos

| Tabla propia | Propósito |
|---|---|
| `mkf_quote_request` | Solicitud principal de cotización. |
| `mkf_quote_request_line` | Productos o servicios solicitados. |
| `mkf_quote_request_file` | Fotos, documentos, listas de materiales. |
| `mkf_quote_invited_company` | Proveedores invitados. |
| `mkf_quote_status` | Estados de cotización. |
| `mkf_quote_status_history` | Historial de estado. |
| `mkf_quote_response` | Respuesta informativa del proveedor. |
| `mkf_quote_response_line` | Detalle de respuesta por producto. |
| `mkf_quote_comparison` | Comparador de respuestas. |
| `mkf_quote_comparison_item` | Criterios comparados. |
| `mkf_quote_message_thread` | Conversación asociada. |
| `mkf_contact_request` | Solicitud de contacto simple. |
| `mkf_contact_request_status_history` | Cambios de estado. |
| `mkf_external_contact_redirect` | Registro de redirección externa. |

---

## 3.9. Leads y oportunidades comerciales

| Tabla propia | Propósito |
|---|---|
| `mkf_lead` | Lead generado desde producto, empresa, búsqueda o CTA. |
| `mkf_lead_source` | Origen del lead. |
| `mkf_lead_status` | Nuevo, en revisión, contactado, respondido, cerrado. |
| `mkf_lead_priority` | Prioridad. |
| `mkf_lead_assignment` | Asignación a empresa o asesor. |
| `mkf_lead_activity` | Seguimiento comercial. |
| `mkf_lead_note` | Notas. |
| `mkf_lead_conversion` | Conversión a contacto, cotización o cierre externo. |
| `mkf_lead_loss_reason` | Motivo de pérdida. |
| `mkf_lead_report_snapshot` | Reportes periódicos. |

---

## 3.10. Resultados de búsqueda, filtros y comparadores

| Tabla propia | Propósito |
|---|---|
| `mkf_search_query_log` | Búsquedas realizadas. |
| `mkf_search_result_log` | Resultados mostrados. |
| `mkf_search_result_click` | Clics en resultados. |
| `mkf_search_filter_usage` | Uso de filtros. |
| `mkf_search_sort_usage` | Ordenamientos usados. |
| `mkf_search_suggestion` | Sugerencias. |
| `mkf_search_synonym` | Sinónimos. |
| `mkf_search_spelling_correction` | Correcciones. |
| `mkf_search_no_result` | Búsquedas sin resultados. |
| `mkf_saved_search` | Búsquedas guardadas. |
| `mkf_search_index_document` | Documento indexado. |
| `mkf_search_ranking_rule` | Reglas de ranking. |
| `mkf_compare_session` | Comparador de productos, empresas o contratistas. |
| `mkf_compare_item` | Elementos comparados. |

---

## 3.11. Ubicación, cobertura y páginas locales

| Tabla propia | Propósito |
|---|---|
| `mkf_geo_country` | País. |
| `mkf_geo_state` | Estado. |
| `mkf_geo_city` | Ciudad. |
| `mkf_geo_zone` | Zona comercial. |
| `mkf_geo_postal_code` | Código postal. |
| `mkf_geo_service_area` | Área de cobertura. |
| `mkf_local_page` | Página local por ciudad. |
| `mkf_local_category_rel` | Categorías disponibles por localidad. |
| `mkf_local_company_rel` | Empresas por ciudad o zona. |
| `mkf_map_marker` | Marcadores de mapa. |
| `mkf_map_cluster` | Agrupación de marcadores. |
| `mkf_location_search_log` | Búsquedas por ubicación. |

---

## 3.12. Ofertas, promociones y publicidad

| Tabla propia | Propósito |
|---|---|
| `mkf_promotion` | Oferta o promoción. |
| `mkf_promotion_type` | Descuento, liquidación, temporada, patrocinado. |
| `mkf_promotion_product_rel` | Productos incluidos. |
| `mkf_promotion_company_rel` | Empresas participantes. |
| `mkf_promotion_category_rel` | Categorías afectadas. |
| `mkf_promotion_city_rel` | Promociones por ciudad. |
| `mkf_coupon` | Cupón informativo. |
| `mkf_ad_campaign` | Campaña publicitaria. |
| `mkf_ad_creative` | Banner o pieza gráfica. |
| `mkf_ad_placement` | Ubicación del anuncio. |
| `mkf_ad_targeting` | Segmentación. |
| `mkf_ad_impression` | Impresiones. |
| `mkf_ad_click` | Clics. |
| `mkf_ad_conversion` | Conversiones. |
| `mkf_sponsored_product` | Producto patrocinado. |
| `mkf_sponsored_company` | Empresa patrocinada. |

---

## 3.13. Reseñas, reputación y moderación

| Tabla propia | Propósito |
|---|---|
| `mkf_review` | Reseña principal. |
| `mkf_review_target_type` | Producto, empresa, contratista, marca. |
| `mkf_review_rating_dimension` | Atención, calidad, disponibilidad, precio, servicio. |
| `mkf_review_media` | Fotos o videos. |
| `mkf_review_response` | Respuesta de empresa o contratista. |
| `mkf_review_vote` | Reseña útil. |
| `mkf_review_report` | Reporte de reseña. |
| `mkf_review_moderation` | Moderación. |
| `mkf_review_appeal` | Apelación. |
| `mkf_reputation_score` | Puntaje reputacional. |
| `mkf_reputation_badge` | Insignias. |
| `mkf_trust_badge` | Verificada, certificada, destacada. |
| `mkf_moderation_case` | Caso de moderación. |
| `mkf_moderation_decision` | Decisión de moderación. |

---

## 3.14. Planes de suscripción y facturación del plan

| Tabla propia | Propósito |
|---|---|
| `mkf_subscription_plan` | Plan gratuito, básico, profesional, premium. |
| `mkf_subscription_plan_feature` | Beneficios por plan. |
| `mkf_subscription_plan_limit` | Límites: productos, promociones, usuarios, sucursales. |
| `mkf_company_subscription` | Suscripción activa. |
| `mkf_subscription_status_history` | Cambios de plan. |
| `mkf_subscription_invoice` | Facturación del plan. |
| `mkf_subscription_payment_reference` | Referencia de pago externa. |
| `mkf_subscription_renewal` | Renovaciones. |
| `mkf_subscription_cancellation` | Cancelaciones. |
| `mkf_subscription_coupon` | Cupones o descuentos. |
| `mkf_subscription_usage` | Uso del plan. |

---

## 3.15. Mensajería, notificaciones y actividad

| Tabla propia | Propósito |
|---|---|
| `mkf_message_thread` | Conversación. |
| `mkf_message` | Mensaje. |
| `mkf_message_attachment` | Adjuntos. |
| `mkf_message_participant` | Participantes. |
| `mkf_message_read_status` | Estado de lectura. |
| `mkf_notification` | Notificación. |
| `mkf_notification_template` | Plantillas. |
| `mkf_notification_channel` | Email, SMS, push, WhatsApp. |
| `mkf_notification_delivery` | Envíos. |
| `mkf_notification_preference` | Preferencias. |
| `mkf_activity_feed` | Feed de actividad. |

---

## 3.16. Favoritos, historial y personalización

| Tabla propia | Propósito |
|---|---|
| `mkf_favorite` | Favoritos del usuario. |
| `mkf_favorite_list` | Listas personalizadas. |
| `mkf_recent_view` | Vistos recientemente. |
| `mkf_user_history` | Historial de navegación. |
| `mkf_user_saved_item` | Productos, empresas, marcas o recursos guardados. |
| `mkf_recommendation` | Recomendaciones personalizadas. |
| `mkf_recommendation_rule` | Reglas de recomendación. |

---

## 3.17. Recursos, blog, calculadoras y documentos técnicos

| Tabla propia | Propósito |
|---|---|
| `mkf_resource_article` | Artículo, guía o tutorial. |
| `mkf_resource_category` | Categoría de contenido. |
| `mkf_resource_tag` | Etiquetas. |
| `mkf_resource_article_tag_rel` | Relación artículo-etiqueta. |
| `mkf_resource_author` | Autor. |
| `mkf_resource_media` | Imágenes y videos. |
| `mkf_resource_download` | PDFs, checklists, plantillas. |
| `mkf_resource_faq` | Preguntas frecuentes. |
| `mkf_resource_video` | Videos. |
| `mkf_calculator` | Calculadoras de materiales. |
| `mkf_calculator_input` | Variables de entrada. |
| `mkf_calculator_result` | Resultados de cálculo. |
| `mkf_glossary_term` | Glosario de ferretería. |
| `mkf_technical_document_directory` | Directorio de documentos técnicos. |

---

## 3.18. Alquiler de equipos

| Tabla propia | Propósito |
|---|---|
| `mkf_rental_equipment` | Equipo disponible en alquiler. |
| `mkf_rental_equipment_category` | Categoría del equipo. |
| `mkf_rental_equipment_media` | Fotos y videos. |
| `mkf_rental_equipment_document` | Manuales, certificados, documentos. |
| `mkf_rental_rate` | Tarifas por hora, día, semana o mes. |
| `mkf_rental_availability` | Disponibilidad. |
| `mkf_rental_booking` | Reserva informativa. |
| `mkf_rental_contract` | Contrato referencial. |
| `mkf_rental_deposit` | Depósito de garantía. |
| `mkf_rental_maintenance` | Mantenimiento. |
| `mkf_rental_inspection` | Inspección. |
| `mkf_rental_return` | Devolución. |
| `mkf_rental_incident` | Incidencias. |

---

## 3.19. Soporte, tickets e información legal

| Tabla propia | Propósito |
|---|---|
| `mkf_support_ticket` | Ticket de soporte. |
| `mkf_support_ticket_message` | Conversación del ticket. |
| `mkf_support_ticket_attachment` | Adjuntos. |
| `mkf_support_category` | Categoría de ayuda. |
| `mkf_support_status` | Estado del ticket. |
| `mkf_support_sla` | SLA. |
| `mkf_support_article` | Artículo de ayuda. |
| `mkf_support_faq` | Preguntas frecuentes. |
| `mkf_support_feedback` | Evaluación del soporte. |
| `mkf_incident_report` | Incidencia o reporte. |
| `mkf_legal_document` | Términos, privacidad, cookies, políticas. |
| `mkf_legal_document_version` | Versiones legales. |
| `mkf_user_legal_acceptance` | Aceptación del usuario. |
| `mkf_cookie_consent` | Consentimiento de cookies. |
| `mkf_cookie_preference` | Preferencias de cookies. |
| `mkf_privacy_request` | Solicitudes de privacidad. |
| `mkf_content_takedown_request` | Solicitudes de eliminación. |
| `mkf_accessibility_report` | Reportes de accesibilidad. |
| `mkf_compliance_audit` | Auditoría de cumplimiento. |

---

## 3.20. Superadministración, auditoría y configuración

| Tabla propia | Propósito |
|---|---|
| `mkf_admin_dashboard` | Configuración del panel administrativo. |
| `mkf_system_setting` | Parámetros generales. |
| `mkf_admin_action` | Acciones administrativas. |
| `mkf_audit_log` | Auditoría general. |
| `mkf_audit_log_detail` | Detalle de auditoría. |
| `mkf_security_event` | Eventos de seguridad. |
| `mkf_backup_log` | Registro de respaldos. |
| `mkf_job_queue` | Cola de procesos. |
| `mkf_system_health_check` | Salud del sistema. |
| `mkf_import_job` | Importaciones masivas. |
| `mkf_export_job` | Exportaciones. |
| `mkf_bulk_action_log` | Acciones masivas. |

---

## 3.21. FUR de arquitectura, gobierno funcional y desarrollo

Estas tablas soportan las infografías FUR internas del proyecto.

| Tabla propia | Propósito |
|---|---|
| `mkf_fur_module` | Ficha única de módulos funcionales. |
| `mkf_fur_module_dependency` | Dependencias entre módulos. |
| `mkf_fur_module_permission` | Permisos por módulo. |
| `mkf_fur_dashboard` | Registro maestro de dashboards. |
| `mkf_fur_user_profile` | Registro maestro de perfiles de usuarios. |
| `mkf_fur_use_case` | Casos de uso. |
| `mkf_fur_use_case_actor` | Actores. |
| `mkf_fur_use_case_flow` | Flujo principal y alternativo. |
| `mkf_fur_use_case_rule` | Reglas de negocio. |
| `mkf_fur_technology` | Tecnologías. |
| `mkf_fur_technology_dependency` | Dependencias tecnológicas. |
| `mkf_fur_sprint` | Sprints. |
| `mkf_fur_sprint_story` | Historias de usuario. |
| `mkf_fur_sprint_task` | Tareas. |
| `mkf_fur_sprint_metric` | Métricas ágiles. |
| `mkf_fur_database_model` | Modelos / tablas documentadas. |
| `mkf_fur_database_field` | Campos documentados. |
| `mkf_fur_database_relation` | Relaciones entre tablas. |
| `mkf_fur_api` | APIs documentadas. |
| `mkf_fur_api_endpoint` | Endpoints. |
| `mkf_fur_integration` | Integraciones conceptuales. |
| `mkf_fur_screen` | Pantallas. |
| `mkf_fur_kpi` | KPIs. |
| `mkf_fur_document` | Documentación funcional y técnica. |
| `mkf_fur_user_flow` | Flujo de usuarios. |
| `mkf_fur_store_flow` | Flujo de ferreterías. |
| `mkf_fur_superadmin_flow` | Flujo de superadministrador. |

---

## 3.22. Analítica, BI y eventos

| Tabla propia | Propósito |
|---|---|
| `mkf_event` | Evento de analítica. |
| `mkf_event_type` | Tipo de evento. |
| `mkf_page_view` | Visualizaciones de página. |
| `mkf_cta_click` | Clics en CTA. |
| `mkf_conversion` | Conversión registrada. |
| `mkf_funnel` | Embudo. |
| `mkf_funnel_step` | Paso del embudo. |
| `mkf_kpi_snapshot` | Foto periódica de KPIs. |
| `mkf_dashboard_widget` | Widgets de dashboard. |
| `mkf_report` | Reportes configurados. |
| `mkf_report_export` | Exportaciones. |
| `mkf_bi_metric` | Métricas BI. |

---

# 4. Relación entre infografías y tablas

| Infografía / módulo | Tablas Odoo referenciales | Tablas propias principales |
|---|---|---|
| Home | `website`, `website_page`, `website_menu`, `product_template`, `res_partner`, `blog_post` | `mkf_landing_page`, `mkf_directory_listing`, `mkf_promotion`, `mkf_search_query_log`, `mkf_geo_city` |
| Productos | `product_template`, `product_product`, `product_category`, `product_public_category`, `product_attribute` | `mkf_product_master`, `mkf_fur_product`, `mkf_product_category`, `mkf_company_product` |
| Ficha del producto | `product_template`, `product_image`, `ir_attachment`, `rating_rating` | `mkf_product_master`, `mkf_product_media`, `mkf_product_document`, `mkf_product_review` |
| FUR – Productos | `product_template`, `product_attribute`, `uom_uom`, `ir_attachment` | `mkf_fur_product`, `mkf_product_code`, `mkf_product_technical_info`, `mkf_product_seo` |
| FUR – Tiendas | `res_partner`, `res_company`, `ir_attachment`, `crm_lead` | `mkf_company`, `mkf_hardware_store_profile`, `mkf_company_branch`, `mkf_company_verification` |
| Directorio de empresas | `res_partner`, `res_company`, `rating_rating` | `mkf_directory_listing`, `mkf_directory_view`, `mkf_directory_click`, `mkf_directory_compare` |
| Perfil de ferretería | `res_partner`, `product_supplierinfo`, `rating_rating`, `ir_attachment` | `mkf_hardware_store_profile`, `mkf_company_product`, `mkf_company_brand_rel`, `mkf_company_gallery` |
| Marcas | `product_template`, `product_category`, `ir_attachment` | `mkf_brand`, `mkf_brand_profile`, `mkf_brand_product_rel`, `mkf_brand_seo` |
| Ofertas y promociones | `utm_campaign`, `mailing_mailing`, `product_pricelist` | `mkf_promotion`, `mkf_coupon`, `mkf_ad_campaign`, `mkf_sponsored_product` |
| Cotizaciones | `sale_order`, `sale_order_line`, `crm_lead`, `mail_message` | `mkf_quote_request`, `mkf_quote_request_line`, `mkf_quote_response`, `mkf_quote_comparison` |
| Leads y oportunidades | `crm_lead`, `crm_stage`, `crm_team` | `mkf_lead`, `mkf_lead_activity`, `mkf_lead_conversion`, `mkf_lead_report_snapshot` |
| Reseñas y reputación | `rating_rating`, `survey_survey`, `mail_message` | `mkf_review`, `mkf_review_response`, `mkf_reputation_score`, `mkf_review_moderation` |
| Área privada ferretería | `res_partner`, `product_template`, `crm_lead`, `sale_order`, `mail_message` | `mkf_company`, `mkf_company_product`, `mkf_lead`, `mkf_quote_request`, `mkf_dashboard_widget` |
| Área privada contratista | `res_partner`, `project_project`, `rating_rating`, `calendar_event` | `mkf_contractor_profile`, `mkf_contractor_portfolio`, `mkf_contractor_service`, `mkf_contractor_reputation` |
| Planes de suscripción | `sale_subscription`, `account_move`, `payment_transaction` | `mkf_subscription_plan`, `mkf_company_subscription`, `mkf_subscription_invoice`, `mkf_subscription_usage` |
| Alquiler de equipos | `product_template`, `stock_quant`, `stock_location`, `sale_order` | `mkf_rental_equipment`, `mkf_rental_rate`, `mkf_rental_booking`, `mkf_rental_maintenance` |
| Centro de soporte | `helpdesk_ticket`, `helpdesk_team`, `mail_message` | `mkf_support_ticket`, `mkf_support_article`, `mkf_incident_report` |
| Información legal | `website_page`, `website_menu`, `ir_attachment` | `mkf_legal_document`, `mkf_user_legal_acceptance`, `mkf_cookie_consent` |
| Panel superadministrador | `res_users`, `ir_model`, `ir_model_access`, `ir_rule`, `ir_logging` | `mkf_admin_dashboard`, `mkf_admin_action`, `mkf_audit_log`, `mkf_moderation_case` |
| FUR – Módulos | `ir_model`, `ir_model_fields`, `ir_ui_menu` | `mkf_fur_module`, `mkf_fur_module_dependency`, `mkf_fur_screen` |
| FUR – Dashboard | `ir_ui_view`, `ir_actions_act_window`, `res_users` | `mkf_fur_dashboard`, `mkf_dashboard_widget`, `mkf_kpi_snapshot` |
| FUR – Perfiles de usuarios | `res_users`, `res_groups`, `ir_model_access` | `mkf_fur_user_profile`, `mkf_user_role`, `mkf_permission` |
| FUR – Casos de uso | `project_task`, `ir_attachment` | `mkf_fur_use_case`, `mkf_fur_use_case_actor`, `mkf_fur_use_case_flow` |
| FUR – Tecnologías | `ir_module_module`, `ir_config_parameter` | `mkf_fur_technology`, `mkf_fur_technology_dependency` |
| FUR – Sprint | `project_project`, `project_task`, `project_milestone` | `mkf_fur_sprint`, `mkf_fur_sprint_story`, `mkf_fur_sprint_metric` |
| FUR – Base de datos Odoo | `ir_model`, `ir_model_fields`, `ir_model_access` | `mkf_fur_database_model`, `mkf_fur_database_field`, `mkf_fur_database_relation` |
| Resultado de búsqueda | `website_track`, `website_visitor`, `product_template` | `mkf_search_query_log`, `mkf_search_result_log`, `mkf_search_result_click`, `mkf_search_filter_usage` |
| Flujo de usuarios | `website_track`, `mail_activity`, `crm_lead` | `mkf_fur_user_flow`, `mkf_event`, `mkf_funnel`, `mkf_conversion` |
| Flujo de tiendas | `res_partner`, `product_template`, `crm_lead`, `rating_rating` | `mkf_fur_store_flow`, `mkf_company`, `mkf_company_product`, `mkf_lead` |
| Flujo de superadministrador | `res_users`, `ir_model`, `ir_rule`, `ir_logging` | `mkf_fur_superadmin_flow`, `mkf_admin_action`, `mkf_audit_log`, `mkf_system_setting` |

---

# 5. Tablas propias mínimas por prioridad

## Prioridad 1 — Núcleo del marketplace

```text
mkf_user
mkf_user_profile
mkf_company
mkf_hardware_store_profile
mkf_supplier_profile
mkf_company_location
mkf_company_branch
mkf_product_master
mkf_fur_product
mkf_product_category
mkf_product_subcategory
mkf_company_product
mkf_company_product_price
mkf_company_product_availability
mkf_quote_request
mkf_quote_request_line
mkf_contact_request
mkf_lead
mkf_message_thread
mkf_message
mkf_notification
mkf_review
mkf_reputation_score
mkf_directory_listing
mkf_search_query_log
mkf_search_result_click
```

## Prioridad 2 — Confianza, conversión y operación empresarial

```text
mkf_company_verification
mkf_company_certification
mkf_company_badge
mkf_company_coverage
mkf_brand
mkf_brand_profile
mkf_promotion
mkf_ad_campaign
mkf_sponsored_product
mkf_quote_response
mkf_quote_comparison
mkf_lead_activity
mkf_company_product_view
mkf_company_product_click
mkf_favorite
mkf_compare_session
mkf_subscription_plan
mkf_company_subscription
mkf_support_ticket
mkf_legal_document
mkf_audit_log
```

## Prioridad 3 — Gobierno FUR, BI, SEO y escalabilidad

```text
mkf_fur_module
mkf_fur_dashboard
mkf_fur_user_profile
mkf_fur_use_case
mkf_fur_technology
mkf_fur_sprint
mkf_fur_database_model
mkf_fur_api
mkf_fur_user_flow
mkf_fur_store_flow
mkf_fur_superadmin_flow
mkf_event
mkf_conversion
mkf_kpi_snapshot
mkf_dashboard_widget
mkf_report
mkf_resource_article
mkf_calculator
mkf_landing_page
mkf_seo_metadata
mkf_schema_markup
mkf_sitemap_entry
mkf_local_page
```

---

# 6. Diferencia clave del modelo de datos

En un eCommerce tradicional, el centro del modelo sería:

```text
Producto → Carrito → Checkout → Pago → Pedido → Entrega
```

En este marketplace de ferretería, el centro del modelo debe ser:

```text
Producto → Proveedor → Comparación → Contacto → Cotización → Canal externo → Reseña
```

Por eso, las tablas propias más importantes no son de checkout ni de inventario transaccional, sino de:

```text
fichas maestras de productos
catálogo publicado por proveedor
precios referenciales
disponibilidad informativa
proveedores y ferreterías
búsqueda
comparadores
cotizaciones
contactos
leads
reseñas
reputación
publicidad
planes
soporte
auditoría
```

La base de datos queda preparada para soportar las infografías del proyecto, mantener una arquitectura enterprise escalable y respetar la regla principal: **el marketplace no vende directamente, no procesa pagos, no administra inventario real y no garantiza precios o disponibilidad; conecta usuarios con ferreterías, proveedores y contratistas.**
