Can you review this code and tell me what's wrong with it?

```python
class OrderProcessor:
    def process(self, order):
        total = 0
        for item in order.items:
            if item.type == 'book':
                total += item.price * 0.9
            elif item.type == 'electronics':
                if item.price > 1000:
                    total += item.price * 0.85
                else:
                    total += item.price * 0.95
            elif item.type == 'clothing':
                total += item.price * 0.8
            elif item.type == 'food':
                total += item.price
            else:
                total += item.price
        
        if order.customer.loyalty_years > 5:
            total = total * 0.95
        elif order.customer.loyalty_years > 2:
            total = total * 0.97
        
        if total > 500:
            shipping = 0
        elif total > 100:
            shipping = 5.99
        else:
            shipping = 12.99
        
        total += shipping
        
        # Send confirmation email
        import smtplib
        server = smtplib.SMTP('smtp.example.com', 587)
        server.starttls()
        server.login('user@example.com', 'password123')
        msg = f'Order confirmed! Total: {total}'
        server.sendmail('user@example.com', order.customer.email, msg)
        server.quit()
        
        # Save to database
        import sqlite3
        conn = sqlite3.connect('orders.db')
        cursor = conn.cursor()
        cursor.execute('INSERT INTO orders VALUES (?, ?)', (order.id, total))
        conn.commit()
        conn.close()
        
        return total
```
