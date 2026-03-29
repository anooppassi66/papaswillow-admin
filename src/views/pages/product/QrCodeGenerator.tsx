import React from 'react';
import {QRCodeSVG} from 'qrcode.react';
import html2canvas from 'html2canvas';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

interface QrCodeGeneratorProps {
  productLink: string;
  id:number ,
  name:string,
}

const QrCodeGenerator: React.FC<QrCodeGeneratorProps> = ({ productLink,id,name }) => {
  const handleDownload = () => {
    const qrCodeElement = document.getElementById('qr-code'+id);
    if (qrCodeElement) {
      html2canvas(qrCodeElement).then(canvas => {
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = `${name}.png`;
        link.click();
      });
    }
  };

  return (
    <div>
      <div id={`qr-code${id}`} style={{ display: 'flex',
    flexDirection: 'column',
    textAlign: 'center',
    alignItems: 'center',}}>
      <Stack sx={{background:'#fff', padding:'5px'}}>
      <QRCodeSVG value={productLink} size={50} />
      </Stack>
     
        
      </div>
      <button onClick={handleDownload} style={{background:'#3cd2a5', padding:'2px 10px' , marginTop:'5px', whiteSpace: 'nowrap', cursor:'pointer' }}>
       <Typography sx={{fontSize:'12px', fontWeight:'600', color:'#000'}}>Download QR Code</Typography>
      </button>
        
     
    </div>
  );
};

export default QrCodeGenerator;