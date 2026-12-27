
<?php  if($inicio === '/index.php'):?>  
   <section class="contacto">
        <div class="contenedor">
            <h3>Encuentra la casa de tus sueños</h3>
            <p>Llene el formulario de contacto y un asesor se pondrá en contacto contigo en breve</p>
            <a href="/contacto.php" class="btn btn__naranja btn_1">Contactanos</a>
        </div>
    </section>
<?php else: ?>
    <main class="contenedor contactanos">
        <h2>Contactanos</h2>
        <picture >
            <source srcset="/build/img/destacada3.webp" type="image/webp">
            <source srcset="/build/img/destacada3.avif" type="image/avif">
            <img loading="lazy" src="/src/img/destacada3.jpg" alt='destacada'>
        </picture>
        <h2>Llene el formulario de Contacto</h2>
        <form class="formulario">
            <fieldset>
                <legend>Información Personal</legend>
                <div class="campo">
                    <label for="nombre">Nombre:</label>
                    <input type="text" name="nombre" id="nombre" placeholder="Su nombre">
                </div>
                <div class="campo">
                    <label for="email">Correo:</label>
                    <input type="email" name="email" id="email" placeholder="Su correo">
                </div>
                <div class="campo">
                    <label for="telefono">Teléfono:</label>
                    <input type="tel" name="telefono" id="telefono" placeholder="Su numero teléfonico">
                </div>
                <div class="campo">
                    <label for="mensaje">Mensaje:</label>
                    <textarea name="Mensaje" id="mensaje"></textarea>
                </div>
            </fieldset>

            <fieldset>
                <legend>Información sobre la propiedad</legend>
                <label for="opciones">Vende o Compra</label>
                <select id="opciones" id="opciones">
                    <option selected disabled>--Seleccione---</option>
                    <option>Compra</option>
                    <option>Vende</option>
                </select>
                <div class="campo medio">
                    <label for="cant" >Precio o Presupuesto:</label>
                    <input type="number" id="cant" name="cant" min="0">
                </div>
            </fieldset>
            <fieldset>
                <legend>Contacto</legend>
                <p>¿Como desea ser contactado?</p>
                 <div class="campo medio">
                    <label for="contact-telefono">Teléfono:</label>
                    <input type="radio" name="contact" value="telefono" id="contact">
                </div>
                 <div class="campo medio">
                    <label for="contact-telefono">E-mail:</label>
                    <input type="radio" name="contact" value="email" id="contact">
                </div>

                <p>Si eligió teléfono, eliga la fecha y la hora en la que podamos ponernos en contacto con usted</p>
                 <div class="campo medio">
                    <label for="fecha">Fecha:</label>
                    <input type="date" name="fecha" id="agenda">
                </div>
                 <div class="campo medio">
                    <label for="hora">Hora:</label>
                    <input type="time" name="contact" value="email" id="contact" min="08:00" max="18:00">
                </div>
            </fieldset>

            <input type="submit" value="Enviar" class="btn btn__verde enviar">
        </form>
    </main>

<?php endif ?>

