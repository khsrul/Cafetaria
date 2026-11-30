<?php

namespace App\Models;

use CodeIgniter\Model;

class InvoiceModel extends Model
{
    protected $DBGroup          = 'default';
    protected $table            = 'invoices';
    protected $primaryKey       = 'invoice_id';
    protected $useAutoIncrement = true;
    protected $insertID         = 0;
    protected $returnType       = 'array';
    protected $useSoftDeletes   = false;
    protected $protectFields    = true;
    protected $allowedFields    = ['order_id', 'total', 'date_order', 'invoice'];

    protected $useTimestamps = false;

    protected $validationRules      = [
        'date_order' => 'required|valid_date',
    ];
    protected $validationMessages   = [
        'date_order' => [
            'required' => 'Kolom tanggal tidak boleh kosong',
            'valid_date' => 'Format tanggal salah, harus DD/MM/YYYY',
        ],
    ];
    protected $skipValidation       = false;
    protected $cleanValidationRules = true;

    public function invoices_data() {
        $this->select('invoices.invoice_id AS id_struk, invoices.invoice AS struk, tables.table_name AS nama_meja, menus.menu_name AS nama_menu, menus.category AS kategori, menus.price AS harga, orders.quantity AS jumlah, invoices.total AS total_harga, invoices.date_order AS tanggal');
        $this->join('orders', 'invoices.order_id = orders.order_id');
        $this->join('menus', 'orders.menu_id = menus.menu_id');
        $this->join('tables', 'orders.table_id = tables.table_id');
        $this->orderBy('invoices.invoice', 'DESC');

        return $this->findAll();
    }

    public function ordered_data($id = null) {
        $this->select('invoices.invoice_id AS id_struk, invoices.invoice AS struk, tables.table_name AS nama_meja, menus.menu_name AS nama_menu, menus.category AS kategori, menus.price AS harga, orders.quantity AS jumlah, invoices.total AS total_harga, invoices.date_order AS tanggal');
        $this->where('invoices.invoice', $id);
        $this->join('orders', 'invoices.order_id = orders.order_id');
        $this->join('menus', 'orders.menu_id = menus.menu_id');
        $this->join('tables', 'orders.table_id = tables.table_id');

        return $this->findAll();
    }

    public function create_invoice($data = null) {
        $this->set($data);
        $this->insert();
        return $this->affectedRows();
    }
}
