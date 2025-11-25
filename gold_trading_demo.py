import backtrader as bt

class GoldStrategy(bt.Strategy):
    params = (
        ('sma_period', 20),
    )
    
    def __init__(self):
        self.sma = bt.indicators.SimpleMovingAverage(
            self.data.close, period=self.params.sma_period
        )
    
    def next(self):
        if self.data.close[0] > self.sma[0] and not self.position:
            self.buy()
        elif self.data.close[0] < self.sma[0] and self.position:
            self.sell()

# Initialize Cerebro engine
cerebro = bt.Cerebro()
cerebro.addstrategy(GoldStrategy)

# Add data feed (you'll need historical XAU/USD data)
# Run backtest
cerebro.run()
cerebro.plot()