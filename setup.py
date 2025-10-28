
from setuptools import setup, find_packages
setup(
    name="freight_management",
    version="0.3.1",
    description="Freight and logistics workflow for ERPNext",
    author="Logicon Technologies",
    license="MIT",
    packages=find_packages(where="freight_management"),
    package_dir={"": "freight_management"},
    include_package_data=True,
    install_requires=[],
)
