FROM php:8.3-fpm

RUN apt-get update && apt-get install -y \
    curl \
    zip \
    unzip

COPY --from=composer:latest /usr/bin/composer /usr/local/bin/composer

RUN groupadd -g 1000 www
RUN useradd -u 1000 -ms /bin/bash -g www www

COPY --chown=www:www . /var/www/enrollment

USER www

WORKDIR /var/www/enrollment