import React, { useEffect } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { useRecoilState, useRecoilValue } from 'recoil';
import MenuCard from '../components/card/Menu';
import { getCategoryMenu, dataMenuUser } from '../components/tools/store/DataMenu';
import { getMenuImageUrl, formatRupiah } from '../components/tools/mockDb';

const Home = () => {
  const [, setCategory] = useRecoilState(getCategoryMenu);
  const getAllMenu = useRecoilValue(dataMenuUser);

  useEffect(() => {
    setCategory('');
  }, [setCategory])

  return (
    <article className='page pb-4'>
      <Container>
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
