import React, { useEffect } from 'react'
import { Container, Row, Col, Badge } from 'react-bootstrap'
import { useRecoilState, useRecoilValue } from 'recoil';
import MenuCard from '../components/card/Menu';
import { getCategoryMenu, dataMenuUser } from '../components/tools/store/DataMenu';
import { getTableName } from '../components/tools/store/Table';
import { getMenuImageUrl, formatRupiah } from '../components/tools/mockDb';

const Home = () => {
  const [, setCategory] = useRecoilState(getCategoryMenu);
  const getAllMenu = useRecoilValue(dataMenuUser);
  const [getTable] = useRecoilState(getTableName);

  useEffect(() => {
    setCategory('');
  }, [setCategory])

  return (
    <article className='page pb-4'>
      <Container>
        {/* Modern Hero Banner */}
        <div className='modern-hero-banner p-4 p-md-5 mb-4 mt-3 text-white'>
          <Row className='align-items-center'>
            <Col lg={8}>
              <Badge bg='light' text='primary' className='rounded-pill px-3 py-2 mb-2 fw-semibold'>
                <i className='fa-solid fa-sparkles me-1'></i> Self-Order Digital Menu
              </Badge>
              <h2 className='fw-bold mb-2'>Nikmati Hidangan Segar Langsung dari Meja Anda</h2>
              <p className='mb-0 opacity-75' style={{ fontSize: '15px' }}>
                {getTable
                  ? `Anda sedang memesan untuk ${getTable}. Silakan pilih menu favorit dan konfirmasi pesanan.`
                  : 'Klik tombol "Pilih Meja" di pojok kanan bawah untuk mulai memesan makanan & minuman.'}
              </p>
            </Col>
          </Row>
        </div>

        <Row>
          <Col md={12} xs={12}>
            <div className='d-flex justify-content-between align-items-center mb-2'>
              <h4 className='title-page mb-0'>Aneka Hidangan</h4>
              <span className='text-muted small'>{getAllMenu.length} menu tersedia</span>
            </div>
            <Row>
              {getAllMenu.map((menu) => (
                <Col lg={4} md={6} xs={6} key={menu.id_menu} className="d-flex mb-3">
                  <div className='menu-list w-100 d-flex flex-column'>
                    <MenuCard
                      menu={menu}
                      category={menu.kategori}
                      img={getMenuImageUrl(menu.foto_menu)}
                      name={menu.nama_menu}
                      price={formatRupiah(menu.harga)}
                    />
                  </div>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </article>
  )
}

export default Home
