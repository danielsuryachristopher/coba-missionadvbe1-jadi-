/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
    return knex.schema.createTable("posts", (table) => {
    table.increments("id").primary();
    table.string("user").notNullable();
    table.string("kelas_saya").notNullable();
    table.string("tutor").notNullable();
    table.text("material").notNullable(); // Text panjang untuk isi materi
    table.integer("pembayaran").notNullable(); // Integer agar bisa di-SUM (total)
    table.text("review").notNullable();   // Text panjang untuk komentar user
    table.string("produk").notNullable();
    table.string("kategori_kelas").notNullable(); 
    table.string("modul_kelas").notNullable();
    table.string("pretest").notNullable();
    table.string("order_id").notNullable();
    table.timestamps(true, true);
    });
  
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable("posts");
};
