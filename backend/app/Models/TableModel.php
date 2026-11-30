<?php

namespace App\Models;

use CodeIgniter\Model;

class TableModel extends Model
{
    protected $DBGroup          = 'default';
    protected $table            = 'tables';
    protected $primaryKey       = 'table_id';
    protected $useAutoIncrement = true;
    protected $insertID         = 0;
    protected $returnType       = 'array';
    protected $useSoftDeletes   = false;
    protected $protectFields    = true;
    protected $allowedFields    = ['table_name', 'capacity', 'area', 'status'];

    protected $useTimestamps = false;

    protected $validationRules = [
        'table_name' => 'required|alpha_numeric_space',
    ];
    protected $validationMessages = [
        'table_name' => [
            'required' => 'Kolom nama meja tidak boleh kosong',
            'alpha_numeric_space' => 'Kolom nama meja hanya boleh berisi huruf dan angka',
        ],
    ];
    protected $skipValidation       = false;
    protected $cleanValidationRules = true;

    public function tables_data()
    {
        return $this->orderBy('table_id', 'ASC')->findAll();
    }

    public function get_table_name($name = null)
    {
        return $this->where('table_name', $name)->first();
    }

    public function insert_table($data = null)
    {
        $this->insert($data);
        return $this->affectedRows();
    }

    public function update_table($id, $data)
    {
        $this->update($id, $data);
        return $this->affectedRows();
    }

    public function delete_table($id)
    {
        $this->delete($id);
        return $this->affectedRows();
    }
}
